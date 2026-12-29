import { requireAdmin } from "@/src/lib/auth";
import { listCertificates } from "@/src/lib/certificates";
import { certificateDate } from "@/src/lib/validation";
import { removeCertificate } from "../../actions";
import CertificateForm from "../../CertificateForm";
import EditItem from "../EditItem";

export default async function CertificatesPage() {
  await requireAdmin();
  const certificates = await listCertificates();

  return (
    <>
      <h1 className="display text-4xl">Certificates</h1>
      <p className="mt-2 text-muted">The newest is shown first. Anyone can open the file or link you add.</p>
      <div className="mt-8 grid items-start gap-6 xl:grid-cols-2">
        <section className="glass p-6">
          <h2 className="display mb-5 text-xl">Add a certificate</h2>
          <CertificateForm key={Math.max(0, ...certificates.map(({ id }) => id))} />
        </section>
        <section className="glass px-6 pb-2 pt-6">
          <h2 className="display text-xl">On your site</h2>
          {certificates.length === 0 ? (
            <p className="mb-4 mt-4 text-muted">No certificates yet. The first one you add will show here.</p>
          ) : (
            <ul className="mt-2 divide-y divide-line">
              {certificates.map((certificate) => (
                <EditItem
                  key={certificate.id}
                  id={certificate.id}
                  title={certificate.title}
                  note={`${certificate.issuer}, ${certificateDate(certificate)}`}
                  remove={removeCertificate}
                >
                  <CertificateForm certificate={certificate} />
                </EditItem>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
