import ts from "typescript";
import type { Plugin } from "vite";

const CONTENT_ARRAY_EXPORTS: Record<string, string> = {
  "/src/content/research.ts": "RESEARCH_PUBLICATIONS",
  "/src/content/articles.ts": "ARTICLES",
  "/src/content/lab.ts": "LAB_EXERCISES",
};

function getPropertyName(name: ts.PropertyName): string | null {
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)) {
    return name.text;
  }
  return null;
}

/**
 * Strips non-published (`draft`, `archived`, etc.) entries from publishable
 * content arrays at build time so unpublished items never enter the bundle.
 */
export function filterPublishedContentSource(code: string, id: string): string | null {
  const normalizedId = id.replace(/\\/g, "/").split("?")[0];
  const matchedEntry = Object.entries(CONTENT_ARRAY_EXPORTS).find(([suffix]) =>
    normalizedId.endsWith(suffix)
  );
  if (!matchedEntry) return null;

  const [, targetExport] = matchedEntry;
  const sourceFile = ts.createSourceFile(normalizedId, code, ts.ScriptTarget.ES2022, true);
  const replacements: Array<{ start: number; end: number; text: string }> = [];

  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const isExported = statement.modifiers?.some(
      (mod) => mod.kind === ts.SyntaxKind.ExportKeyword
    );
    if (!isExported) continue;

    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || declaration.name.text !== targetExport) {
        continue;
      }
      if (!declaration.initializer || !ts.isArrayLiteralExpression(declaration.initializer)) {
        throw new Error(
          `[publish-filter] ${targetExport} in ${normalizedId} must be initialized with an inline array literal.`
        );
      }

      const keptElements: string[] = [];
      for (const element of declaration.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) {
          throw new Error(
            `[publish-filter] ${targetExport} in ${normalizedId} must contain only inline object literals so non-published content cannot leak via references.`
          );
        }

        const statusProp = element.properties.find(
          (prop): prop is ts.PropertyAssignment =>
            ts.isPropertyAssignment(prop) && getPropertyName(prop.name) === "publicationStatus"
        );

        if (!statusProp || !ts.isStringLiteralLike(statusProp.initializer)) {
          throw new Error(
            `[publish-filter] Each entry in ${targetExport} (${normalizedId}) must declare a string-literal publicationStatus.`
          );
        }

        if (statusProp.initializer.text === "published") {
          keptElements.push(code.slice(element.getStart(sourceFile), element.getEnd()));
        }
      }

      replacements.push({
        start: declaration.initializer.getStart(sourceFile),
        end: declaration.initializer.getEnd(),
        text: keptElements.length > 0 ? `[\n  ${keptElements.join(",\n  ")}\n]` : "[]",
      });
    }
  }

  if (replacements.length === 0) return null;

  let output = code;
  for (const rep of replacements.sort((a, b) => b.start - a.start)) {
    output = output.slice(0, rep.start) + rep.text + output.slice(rep.end);
  }
  return output;
}

export function publishFilterPlugin(): Plugin {
  return {
    name: "mission-2028-publish-filter",
    enforce: "pre",
    apply: "build",
    transform(code, id) {
      const filtered = filterPublishedContentSource(code, id);
      if (filtered === null) return null;
      return { code: filtered, map: null };
    },
  };
}
