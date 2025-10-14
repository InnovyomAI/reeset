import ContactForm from "@/components/ContactForm";
import { FadeIn } from "@/components/Effects";

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 grid gap-12 md:grid-cols-2">
      <div>
        <h2 className="mb-6 text-3xl font-bold text-red">Get in Touch</h2>
        <ContactForm />
      </div>
      <FadeIn>
        <div className="space-y-4 text-blue">
          <p><strong>Address:</strong> 1787 Hekla Ave, Winnipeg MB. R2R 0K3</p>
          <p>
            <strong>Phone:</strong>{" "}
            <a href="tel:+12045551234" className="text-red hover:text-green">
              +1 (204) 952-4696
            </a>
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:reesettruck@gmail.com" className="text-red hover:text-green">
              reesettruck@gmail.com
            </a>
          </p>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2568.3967620288813!2d-97.19730559999999!3d49.928896099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x52ea730a0db8d2c3%3A0xcb23a762023f6dc9!2sReeset%20truck%20%26trailer%20service%20ltd.!5e0!3m2!1sen!2sca!4v1760040429812!5m2!1sen!2sca" 
          width="800" 
          height="450" 
          style={{border:0}}
          allowFullScreen
          loading="lazy" 
          ></iframe>
        </div>
      </FadeIn>
    </main>
  );
}
