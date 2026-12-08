import SectionHeading from "@/components/section-heading";
import FaqList from "@/components/faq-list";
import JsonLd from "@/components/seo/json-ld";
import { homeFaqs } from "@/lib/faq";
import { faqSchema } from "@/lib/schema";

export default function Faq() {
  return (
    <section id="faq" className="bg-sand/85 px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Pertanyaan umum" />
        <div className="mt-12">
          <FaqList faqs={homeFaqs} />
        </div>
      </div>
      <JsonLd data={faqSchema(homeFaqs)} />
    </section>
  );
}
