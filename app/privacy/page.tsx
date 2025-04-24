"use client";

import { SiteHeader } from "@/components/site-header";
import { useRouter } from "next/navigation";

export default function PrivacyPage() {
  const router = useRouter();

  const handleNavigate = (href: string) => {
    router.push(`/${href}`);
  };

  return (
    <>
      <SiteHeader onNavigate={handleNavigate} />
      <div className="absolute inset-0 top-0 bg-black overflow-y-auto pt-24 pb-16">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="relative">
            <h1 className="text-4xl font-bold mb-12 text-center text-white">
              Privacy Policy
            </h1>
          </div>
          <div className="prose prose-invert mx-auto">
            <div className="space-y-8 text-zinc-300">
              <p className="text-sm text-zinc-500 text-right">
                Last updated: April 23, 2025
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Introduction
              </h2>
              <p className="leading-relaxed">
                MRKT Technologies Inc. (&ldquo;us&rdquo;, &ldquo;we&rdquo;, or
                &ldquo;our&rdquo;) operates the website
                <a
                  href="https://www.mrktedge.ai"
                  className="text-blue-400 hover:text-blue-300"
                >
                  {" "}
                  www.mrktedge.ai
                </a>{" "}
                and associated services, applications, or tools (hereinafter
                referred to as the &ldquo;Service&rdquo;).
              </p>
              <p className="leading-relaxed">
                We use your data to provide and improve the Service. By using
                the Service, you agree to the collection and use of information
                in accordance with this policy.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Definitions
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong>SERVICE</strong> refers to www.mrktedge.ai operated by
                  MRKT Technologies Inc.
                </li>
                <li>
                  <strong>PERSONAL DATA</strong> means identifiable data about a
                  living individual.
                </li>
                <li>
                  <strong>USAGE DATA</strong> is data collected automatically by
                  using the Service.
                </li>
                <li>
                  <strong>COOKIES</strong> are small files stored on your
                  device.
                </li>
                <li>
                  <strong>DATA CONTROLLER</strong> is MRKT Technologies Inc.
                </li>
                <li>
                  <strong>DATA PROCESSORS</strong> are third parties processing
                  data on our behalf.
                </li>
                <li>
                  <strong>USER</strong> or <strong>DATA SUBJECT</strong> is the
                  individual using the Service.
                </li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Information Collection and Use
              </h2>
              <p className="leading-relaxed">
                We collect various types of information to provide and improve
                our Service:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>Email address</li>
                <li>First and last name</li>
                <li>Cookies and usage data</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Usage Data
              </h2>
              <p className="leading-relaxed">
                May include your IP address, browser type, device info, visit
                duration, etc.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Cookies
              </h2>
              <p className="leading-relaxed">
                We use Session, Preference, and Security cookies. You may
                disable cookies via browser settings, but this may affect
                functionality.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Use of Data
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                <li>To provide and maintain the Service</li>
                <li>To notify you of updates</li>
                <li>To provide support and improve functionality</li>
                <li>To analyze Service usage</li>
                <li>To enforce legal agreements and policies</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Retention of Data
              </h2>
              <p className="leading-relaxed">
                We retain Personal Data as long as necessary for Service and
                legal requirements.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Transfer of Data
              </h2>
              <p className="leading-relaxed">
                Your data may be transferred to and stored outside your
                jurisdiction. By using our Service, you consent to this
                transfer.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Disclosure of Data
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                <li>To comply with legal obligations</li>
                <li>In the event of a business transaction</li>
                <li>To our affiliates and subsidiaries</li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Security of Data
              </h2>
              <p className="leading-relaxed">
                We take appropriate measures to secure your data but cannot
                guarantee 100% security.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Your GDPR Rights
              </h2>
              <p className="leading-relaxed">
                EU/EEA users have rights to access, correct, delete, restrict,
                and object to the use of their data.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Service Providers
              </h2>
              <p className="leading-relaxed">
                We use third-party services such as:
                <br />
                <a
                  href="https://policies.google.com/privacy"
                  className="text-blue-400 hover:text-blue-300"
                >
                  Google Analytics
                </a>{" "}
                and{" "}
                <a
                  href="https://stripe.com/us/privacy"
                  className="text-blue-400 hover:text-blue-300"
                >
                  Stripe
                </a>
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Links to Other Sites
              </h2>
              <p className="leading-relaxed">
                We are not responsible for the privacy practices of third-party
                sites linked from our Service.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Children&apos;s Privacy
              </h2>
              <p className="leading-relaxed">
                We don&apos;t knowingly collect data from individuals under 18.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Changes to This Policy
              </h2>
              <p className="leading-relaxed">
                We may update this policy periodically. Any changes will be
                posted here with an updated effective date.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Contact Us
              </h2>
              <p className="leading-relaxed">
                If you have any questions, contact us at{" "}
                <a
                  href="mailto:support@mrktedge.ai"
                  className="text-blue-400 hover:text-blue-300"
                >
                  support@mrktedge.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
