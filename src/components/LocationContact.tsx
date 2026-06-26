import Image from "next/image";

export default function LocationContact() {
  return (
    <section id="location-contact" aria-labelledby="location-heading" className="border-t border-soft-sand">

      {/* Come Say Hello — two-column layout */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* LEFT: info column — stretches to match map height */}
          <div className="flex flex-col justify-between gap-8">

            {/* Headline + body */}
            <div className="flex flex-col gap-3">
              <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
                Come Say Hello
              </p>
              <h2
                id="location-heading"
                className="font-display text-heading font-extrabold text-charcoal"
              >
                Find Us In<br />Chandivali
              </h2>
              <p className="font-sans text-body text-charcoal/70 leading-relaxed">
                Located in the heart of Nahar, Chandivali, The Motley Otters is a welcoming space designed for children to learn, explore and grow.
              </p>
            </div>

            {/* Address + CTA */}
            <div className="flex flex-col gap-6">
              <dl className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <dt className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
                    Address
                  </dt>
                  <dd className="font-sans text-body text-charcoal/70 leading-relaxed">
                    Bees &amp; Cubs, Nahar
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
                    Contact
                  </dt>
                  <dd className="flex flex-wrap items-center gap-2">
                    <a href="mailto:admin@themotleyotters.com" className="font-sans text-body text-charcoal/70 hover:text-motley-teal transition-colors duration-150 underline-offset-4 hover:underline">
                      admin@themotleyotters.com
                    </a>
                    <span className="font-sans text-body text-charcoal/30" aria-hidden="true">|</span>
                    <a href="tel:+919326009957" className="font-sans text-body text-charcoal/70 hover:text-motley-teal transition-colors duration-150 underline-offset-4 hover:underline">
                      +91 9326009957
                    </a>
                  </dd>
                </div>
              </dl>

              <a
                href="https://maps.app.goo.gl/iYKozD4yScevt4wa8"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-motley-teal text-white font-sans text-ui font-semibold px-7 py-3.5 rounded-pill hover:bg-motley-teal/90 transition-colors duration-150"
              >
                Get Directions
              </a>
            </div>

          </div>

          {/* RIGHT: map */}
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative">
            <Image src="/images/location-map.png" alt="Map showing the location of The Motley Otters in Chandivali, Mumbai" fill className="object-cover" />
          </div>

        </div>
      </div>

      {/* Closing CTA */}
      <div className="bg-soft-sand/40 border-t border-soft-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal mb-4">
            Ready To Join The Fun?
          </p>
          <h2
            aria-hidden="true"
            className="font-display text-heading font-extrabold text-charcoal max-w-2xl mb-6"
          >
            We&rsquo;d Love To<br />Meet You
          </h2>
          <p className="font-sans text-body text-charcoal/70 leading-relaxed max-w-lg mb-10">
            Whether you&rsquo;re exploring programs for a toddler or looking for enrichment activities for your child, we&rsquo;d love to help.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/919326009957"
              className="bg-motley-teal text-white font-sans text-ui font-semibold px-8 py-4 rounded-pill text-center hover:bg-motley-teal/90 transition-colors duration-150"
            >
              WhatsApp Us
            </a>
            <a
              href="mailto:admin@themotleyotters.com"
              className="bg-white border border-soft-sand text-charcoal font-sans text-ui font-semibold px-8 py-4 rounded-pill text-center hover:border-motley-teal hover:text-motley-teal transition-colors duration-150"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>

      <footer className="border-t border-soft-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <p className="font-sans text-caption text-charcoal/40">
            © 2025 Yazzle House Pvt Limited. All rights reserved.
          </p>
        </div>
      </footer>

    </section>
  );
}
