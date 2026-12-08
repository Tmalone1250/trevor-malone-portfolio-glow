import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import { LAB_EXERCISES } from "@/content/lab";
import { validateAndFilterPublished } from "@/content/publishing";
import NotFound from "./NotFound";

const PUBLISHED_LABS = validateAndFilterPublished(LAB_EXERCISES);

function LabSection({ title, text, items }: { title: string; text?: string; items?: string[] }) {
  if (!text && (!items || items.length === 0)) return null;
  return (
    <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
      <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">{title}</h2>
      {text && <p className="text-sm leading-relaxed text-[#94A3B8]">{text}</p>}
      {items && items.length > 0 && (
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[#94A3B8]">
          {items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function LabDetail() {
  const { slug } = useParams<{ slug: string }>();
  const lab = PUBLISHED_LABS.find((l) => l.slug === slug);

  if (!lab) {
    return <NotFound />;
  }

  return (
    <SiteLayout>
      <PageContainer>
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-[#94A3B8]">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-[#38BDF8]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/lab" className="hover:text-[#38BDF8]">Home Lab</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#E2E8F0]" aria-current="page">{lab.id} — {lab.title}</li>
          </ol>
        </nav>

        <header className="mb-8 border-b border-[#263344] pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs text-[#38BDF8]">
              {lab.category}
            </span>
            <span className="rounded-md border border-[#263344] bg-[#101925] px-2.5 py-0.5 font-mono text-xs text-[#94A3B8]">
              {lab.difficulty}
            </span>
            <StatusBadge status={lab.completionStatus === "completed" ? "completed" : "ongoing-study"} />
            {lab.completedAt && (
              <span className="font-mono text-xs text-[#94A3B8]">
                Completed: {lab.completedAt}
              </span>
            )}
          </div>
          <h1 className="text-3xl font-bold text-[#E2E8F0]">{lab.title}</h1>
          {lab.environment && (
            <p className="mt-2 font-mono text-xs text-[#38BDF8]">{lab.environment}</p>
          )}
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#94A3B8]">{lab.summary}</p>
          {lab.technologies && lab.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {lab.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#263344] bg-[#080D14] px-2 py-0.5 font-mono text-xs text-[#94A3B8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="space-y-6">
          <LabSection title="Lab Objectives" items={lab.learningObjectives} />

          {/* Network Topology */}
          {(lab.topologyDescription || lab.topologyImage) && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Network Topology</h2>
              {lab.topologyDescription && (
                <p className="mb-4 text-sm leading-relaxed text-[#94A3B8]">
                  {lab.topologyDescription}
                </p>
              )}
              {lab.topologyImage && (
                <figure className="overflow-hidden rounded-lg border border-[#263344] bg-[#080D14] p-3">
                  <img
                    src={lab.topologyImage}
                    alt={`${lab.id} ${lab.title} network topology diagram`}
                    className="h-auto w-full rounded"
                  />
                  {lab.topologyCaption && (
                    <figcaption className="mt-2 font-mono text-xs text-[#94A3B8]">
                      {lab.topologyCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </section>
          )}

          {/* Device Inventory */}
          {lab.deviceInventory && lab.deviceInventory.length > 0 && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Device Inventory</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[#263344] text-left text-xs">
                  <thead>
                    <tr className="bg-[#080D14]">
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Device</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Model</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lab.deviceInventory.map((d) => (
                      <tr key={d.device}>
                        <td className="border border-[#263344] px-3 py-2 font-mono text-[#38BDF8]">{d.device}</td>
                        <td className="border border-[#263344] px-3 py-2 text-[#E2E8F0]">{d.model}</td>
                        <td className="border border-[#263344] px-3 py-2 text-[#94A3B8]">{d.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* IP Addressing & VLAN Assignments */}
          {lab.vlanAddressing && lab.vlanAddressing.length > 0 && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">
                IP Addressing &amp; VLAN Assignments
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[#263344] text-left text-xs">
                  <thead>
                    <tr className="bg-[#080D14]">
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">VLAN</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Name</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Subnet</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Gateway</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Assignment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lab.vlanAddressing.map((v) => (
                      <tr key={v.vlan}>
                        <td className="border border-[#263344] px-3 py-2 font-mono text-[#38BDF8]">{v.vlan}</td>
                        <td className="border border-[#263344] px-3 py-2 text-[#E2E8F0]">{v.name}</td>
                        <td className="border border-[#263344] px-3 py-2 font-mono text-[#94A3B8]">{v.subnet}</td>
                        <td className="border border-[#263344] px-3 py-2 font-mono text-[#94A3B8]">{v.gateway}</td>
                        <td className="border border-[#263344] px-3 py-2 text-[#94A3B8]">{v.ports}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {lab.addressingPlan && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Addressing Plan</h2>
              <pre className="overflow-x-auto rounded-lg border border-[#263344] bg-[#080D14] p-4 font-mono text-xs text-[#E2E8F0]">
                <code>{lab.addressingPlan}</code>
              </pre>
            </section>
          )}
          {lab.configurationExamples && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Configuration Examples</h2>
              <pre className="overflow-x-auto rounded-lg border border-[#263344] bg-[#080D14] p-4 font-mono text-xs text-[#E2E8F0]">
                <code>{lab.configurationExamples}</code>
              </pre>
            </section>
          )}
          <LabSection title="Implementation Methodology" items={lab.implementationSteps} />

          {/* Troubleshooting & Root-Cause Analysis */}
          {lab.troubleshootingIncidents && lab.troubleshootingIncidents.length > 0 && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-4 text-lg font-semibold text-[#E2E8F0]">
                Troubleshooting &amp; Root-Cause Analysis
              </h2>
              <div className="space-y-4">
                {lab.troubleshootingIncidents.map((inc) => (
                  <div
                    key={inc.issue}
                    className="rounded-lg border border-[#263344] bg-[#080D14] p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#38BDF8]">{inc.issue}</h3>
                    <dl className="mt-2 space-y-1.5 text-xs text-[#94A3B8]">
                      <div>
                        <dt className="inline font-semibold text-[#E2E8F0]">Symptoms: </dt>
                        <dd className="inline">{inc.symptoms}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#E2E8F0]">Diagnostics: </dt>
                        <dd className="inline font-mono">{inc.diagnosticCommands.join(", ")}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#E2E8F0]">Root Cause: </dt>
                        <dd className="inline">{inc.rootCause}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#E2E8F0]">Resolution: </dt>
                        <dd className="inline">{inc.resolution}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#E2E8F0]">Verification: </dt>
                        <dd className="inline">{inc.verification}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          )}

          <LabSection title="Connectivity Verification & Observed Results" items={lab.observedResults} />
          <LabSection title="Security Considerations" items={lab.securityConsiderations} />
          <LabSection title="Technical Lessons Learned" items={lab.lessonsLearned} />

          {/* Supporting Artifacts & GitHub Links */}
          {lab.links && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">
                Supporting Artifacts &amp; GitHub Links
              </h2>
              <div className="flex flex-wrap gap-3">
                {lab.links.repo && (
                  <a
                    href={lab.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-medium text-[#080D14] hover:bg-[#7DD3FC]"
                  >
                    Repository <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {lab.links.readme && (
                  <a
                    href={lab.links.readme}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Lab README <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {lab.links.verification && (
                  <a
                    href={lab.links.verification}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Verification Evidence <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {lab.links.troubleshooting && (
                  <a
                    href={lab.links.troubleshooting}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Troubleshooting Case Study <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {lab.links.pkt && (
                  <a
                    href={lab.links.pkt}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Packet Tracer (.pkt) <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </section>
          )}
        </div>

        <div className="mt-10 border-t border-[#263344] pt-6">
          <Link
            to="/lab"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home Lab
          </Link>
        </div>
      </PageContainer>
    </SiteLayout>
  );
}
