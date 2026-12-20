import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function ContactPage() {
  return (
    <div className="bg-black text-white min-h-svh">
      <ContactSpotlightRoom
        label="CONTACT WEBFINITY"
        title="Initiate a Project"
        description="Discuss your project with Webfinity."
        email="webfinity.ma@gmail.com"
        roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
        roomAlt="Dark minimalist agency studio with metallic desk and warm ambient lighting"
      />
    </div>
  );
}
