import { mapEmbedUrl } from "@/lib/content/contact";

export default function ContactMap() {
  return (
    <section className="relative z-2 h-[600px] bg-[#eae8e4] max-md:h-[420px]">
      <iframe
        title="Camellia Buildtech head office location"
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block size-full border-0"
      />
    </section>
  );
}
