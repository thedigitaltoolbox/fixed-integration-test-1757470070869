/* Generated from SiteSpec */
import SplitWithImage from "@/sections/SplitWithImage";
import ThreeTiers from "@/sections/ThreeTiers";
import OffsetWithFeatureList from "@/sections/OffsetWithFeatureList";
import WithTestimonial from "@/sections/WithTestimonial";

export default function home(){
  return (<main>
    <SplitWithImage {...{
  headline: "Transform Your Business with Fixed Integration Test",
  subhead: "Seamless solutions tailored for your needs.",
  imageUrl: "https://example.com/image.jpg",
  primaryCta: {
    text: "Get Started Today",
    href: "/get-started"
  },
  secondaryCta: {
    text: "Learn More",
    href: "/services"
  }
}} />
    <ThreeTiers {...{
  title: "Choose Your Plan",
  subtitle: "Flexible pricing to suit your needs",
  tiers: [
    {
      name: "Basic",
      id: "basic-plan",
      href: "/pricing/basic",
      priceMonthly: "$19",
      description: "Ideal for individuals starting out.",
      features: [
        "Access to basic features",
        "Email support",
        "Community access"
      ],
      mostPopular: false
    },
    {
      name: "Pro",
      id: "pro-plan",
      href: "/pricing/pro",
      priceMonthly: "$49",
      description: "Perfect for small teams looking to grow.",
      features: [
        "All Basic features",
        "Priority support",
        "Advanced analytics"
      ],
      mostPopular: true
    },
    {
      name: "Enterprise",
      id: "enterprise-plan",
      href: "/pricing/enterprise",
      priceMonthly: "$99",
      description: "Comprehensive solution for large organizations.",
      features: [
        "All Pro features",
        "Dedicated account manager",
        "Custom integrations"
      ],
      mostPopular: false
    }
  ]
}} />
    <OffsetWithFeatureList {...{
  title: "Key Features of Our Products",
  subtitle: "Discover what sets us apart",
  items: [
    {
      title: "Seamless Integration",
      body: "Easily connect with your existing systems for a smooth workflow.",
      icon: "integration_icon"
    },
    {
      title: "Real-Time Analytics",
      body: "Gain insights instantly with our powerful analytics tools.",
      icon: "analytics_icon"
    },
    {
      title: "User-Friendly Interface",
      body: "Navigate effortlessly with our intuitive design.",
      icon: "interface_icon"
    },
    {
      title: "24/7 Support",
      body: "Our dedicated team is here to assist you anytime.",
      icon: "support_icon"
    }
  ]
}} />
    <WithTestimonial {...{
  headline: "What Our Customers Say",
  subhead: "Real feedback from satisfied clients.",
  imageUrl: "https://example.com/testimonial-image.jpg",
  primaryCta: {
    text: "Read More Testimonials",
    href: "/testimonials"
  },
  secondaryCta: {
    text: "Share Your Experience",
    href: "/share-feedback"
  }
}} />
  </main>);
}
