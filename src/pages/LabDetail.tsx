import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";
import { StatusBadge } from "@/components/common/StatusBadge";
import type { LabExercise } from "@/content/lab";
import { getPublishedLabBySlug } from "@/services/contentRepository";
import NotFound from "./NotFound";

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
  const [lab, setLab] = useState<LabExercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    getPublishedLabBySlug(slug)
      .then((res) => {
        if (!cancelled) setLab(res);
      })
      .catch(() => {
        if (!cancelled) {
          setLab(null);
          setError("Unable to load lab details right now.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <SiteLayout>
        <PageContainer>
          <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
            Loading lab details...
          </div>
        </PageContainer>
      </SiteLayout>
    );
  }

  if (error) {
    return (
      <SiteLayout>
        <PageContainer>
          <div className="rounded-xl border border-[#263344] bg-[#101925] p-8 text-sm text-[#94A3B8]">
            {error}
          </div>
        </PageContainer>
      </SiteLayout>
    );
  }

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
            {lab.completionStatus === "in-progress" && (
              <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs text-amber-300">
                In Development
              </span>
            )}
            {lab.version && (
              <span className="rounded-md border border-[#263344] bg-[#080D14] px-2.5 py-0.5 font-mono text-xs text-[#E2E8F0]">
                {lab.version}
              </span>
            )}
            {lab.initiative && (
              <span className="rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs text-[#38BDF8]">
                {lab.initiative}
              </span>
            )}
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


          {/* Baseline Metrics */}
          {lab.baselineMetrics && lab.baselineMetrics.length > 0 && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Current Implementation Status</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {lab.baselineMetrics.map((m) => (
                  <div key={m.label} className="rounded-lg border border-[#263344] bg-[#080D14] p-3">
                    <div className="font-mono text-lg font-bold text-[#38BDF8]">{m.value}</div>
                    <div className="mt-1 text-xs text-[#94A3B8]">{m.label}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Physical Campus Topology */}
          {lab.physicalTopologyImage && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Physical Campus Topology</h2>
              <figure className="overflow-hidden rounded-lg border border-[#263344] bg-[#080D14] p-3">
                <img
                  src={lab.physicalTopologyImage}
                  alt={`${lab.id} ${lab.title} physical campus topology diagram`}
                  className="h-auto w-full rounded"
                />
                {lab.physicalTopologyCaption && (
                  <figcaption className="mt-2 font-mono text-xs text-[#94A3B8]">
                    {lab.physicalTopologyCaption}
                  </figcaption>
                )}
              </figure>
            </section>
          )}

          {/* Technical Audit Findings */}
          {lab.auditFindings && lab.auditFindings.length > 0 && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-2 text-lg font-semibold text-[#E2E8F0]">Technical Audit Findings</h2>
              <p className="mb-4 text-xs text-[#94A3B8]">
                Twelve documented baseline findings (functional remediation has not yet been performed).
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-[#263344] text-left text-xs">
                  <thead>
                    <tr className="bg-[#080D14]">
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">ID</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Finding</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Classification</th>
                      <th className="border border-[#263344] px-3 py-2 font-semibold text-[#E2E8F0]">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lab.auditFindings.map((f) => (
                      <tr key={f.id}>
                        <td className="border border-[#263344] px-3 py-2 font-mono text-[#38BDF8]">{f.id}</td>
                        <td className="border border-[#263344] px-3 py-2 text-[#E2E8F0]">{f.finding}</td>
                        <td className="border border-[#263344] px-3 py-2 font-mono text-[#94A3B8]">{f.classification}</td>
                        <td className="border border-[#263344] px-3 py-2 text-[#94A3B8]">{f.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Engineering Roadmap */}
          {lab.roadmap && lab.roadmap.length > 0 && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-3 text-lg font-semibold text-[#E2E8F0]">Engineering Roadmap</h2>
              <ul className="space-y-2 text-xs">
                {lab.roadmap.map((r) => (
                  <li key={r.version} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#263344] bg-[#080D14] px-3 py-2">
                    <span className="font-mono text-[#E2E8F0]">
                      <strong className="text-[#38BDF8]">{r.version}</strong> — {r.title}
                    </span>
                    <span className={
                      r.status === "baseline" || r.status === "verified"
                        ? "font-mono text-emerald-400"
                        : r.status === "in-progress"
                          ? "font-mono text-amber-400"
                          : "font-mono text-[#94A3B8]"
                    }>
                      {r.status === "baseline" ? "Established Baseline" : r.status === "verified" ? "Verified Checkpoint" : r.status === "in-progress" ? "In Progress" : "Planned"}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Security & Simulation Disclosure */}
          {lab.securityDisclosure && (
            <section className="rounded-xl border border-[#263344] bg-[#101925] p-6">
              <h2 className="mb-2 text-lg font-semibold text-[#E2E8F0]">Security &amp; Simulation Disclosure</h2>
              <p className="text-sm leading-relaxed text-[#94A3B8]">{lab.securityDisclosure}</p>
            </section>
          )}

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
                {lab.links.audit && (
                  <a
                    href={lab.links.audit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Technical Audit <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {lab.links.roadmap && (
                  <a
                    href={lab.links.roadmap}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Roadmap <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {lab.links.security && (
                  <a
                    href={lab.links.security}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#263344] bg-[#080D14] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#38BDF8]"
                  >
                    Security Documentation <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
