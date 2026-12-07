---
# Home page. Every section below is rendered by layouts/home.html (partials in layouts/_partials/home/).
# Text fields accept Markdown (**bold**, [links](/blog/)).
# To hide a section, add `hidden: true` under it.
title: "Elevating Your Digital Real Estate"
# SEO: browser tab / Google headline, and the Google search snippet
seoTitle: "Island Monkeys | Web Design & SEO in the Visayas"
summary: "Web design, SEO & digital marketing agency for local businesses in Dumaguete, Dauin, Bohol, Cebu and Davao. WordPress, Shopify and Google Ads experts."
# Hero paragraph under the headline
description: "A premier digital agency specialising in high-performance web infrastructure, modern search visibility, and revenue-driven marketing."

hero:
  # Image on the right (path in assets/img/). Leave empty for the neutral placeholder.
  image: "img/hero.jpg"
  # Optional trims for empty space around the subject:
  #   crop: "WIDTHxHEIGHT" (from the centre)   or   cropBox: "x,y,width,height" (exact box, in original pixels)
  imageAlt: "Laptop with floating dashboard panels and a rising growth chart"
  primary: { text: "Get in touch", url: "#contact" }
  secondary: { text: "Our services", url: "#services" }

about:
  id: "about"
  title: "About Us"
  text: "The Island Monkeys is a digital agency specializing in high-performance web infrastructure, modern search visibility, and revenue-driven marketing. We partner with hospitality brands and high-growth e-commerce enterprises to architect, manage, and scale digital experiences that capture market share and drive direct revenue. We partner with local businesses across the Visayas region."

# "Our Philosophy" section below the About band: heading, subtitle + text, then the three pillars
philosophy:
  id: "philosophy"
  title: "Our Philosophy"
  subtitle: "Elevating Your \"Digital Real Estate\""
  subtext: "We treat your online presence as your most valuable flagship property. We do not just launch websites; we act as the architects, property managers, and growth strategists for your digital real estate."
  items:
    - icon: "code"
      title: "The Foundation"
      text: "Building fast, scalable, and beautifully designed digital structures."
    - icon: "shield"
      title: "The Upkeep & Security"
      text: "Acting as your digital caretakers with proactive maintenance and robust security protocols."
    - icon: "globe"
      title: "The Roads & Signage"
      text: "Engineering the digital highways that drive high-intent traffic directly to your front door."
  link: { text: "Why choose us", url: "#why-us" }

services:
  id: "services"
  title: "What We Do"
  intro: "Architecture, search and marketing, managed by one team."
  items:
    - icon: "code"
      title: "Web Development & Management"
      points:
        - "Custom WordPress Solutions: Developing and managing end-to-end websites tailored for dynamic content."
        - "Shopify Stores: Building robust, e-commerce platforms powered by Shopify."
    - icon: "search"
      title: "Future-Proof Search: SEO & AI Discovery"
      points:
        - "Comprehensive technical, on-page, and off-page SEO to help you dominate traditional search engine results."
        - "Expert data structuring using AI search best practices, so platforms like ChatGPT and Google AI Overviews confidently cite and recommend your brand."
    - icon: "chart"
      title: "Targeted Marketing & Retention"
      points:
        - "Google Ads: Driving immediate, highly motivated traffic to your site through targeted search campaigns."
        - "Nurturing your leads and maximizing lifetime value through automated email campaigns."
  link: { text: "How we can help your business", url: "/blog/what-we-do/" }

industries:
  id: "industries"
  title: "Industries We Serve"
  intro: "Deep experience where digital performance matters most."
  items:
    - title: "Hospitality & Resorts"
      # Image (path in assets/img/). Leave empty for the neutral placeholder.
      image: "img/hospitality-resortsv3.jpg"
      imageAlt: "Resort pool deck with sun loungers and an umbrella facing the sea"
      text: "We manage the digital footprint for high-end resorts, ensuring your property is positioned as a premium destination."
      points:
        - "**OTA Integration:** We implement seamless Online Travel Agency (OTA) integrations to synchronize inventory, maximize occupancy rates, and ultimately drive higher margins through direct booking strategies."
        - "**AI-Ready Discovery:** We ensure your property is visible not just to traditional search engines, but to the next generation of travelers planning trips via AI."
      link: { text: "Explore solutions", url: "/blog/what-we-do/" }
    - title: "Global E-Commerce"
      image: "img/global-ecommercev3.jpg"
      imageAlt: "Laptop showing an online furniture store on a desk"
      text: "We scale online retailers, with a strong footprint in the Australian market, by building robust backend architectures and optimizing conversion funnels that turn casual browsers into lifetime customers."
      link: { text: "Explore solutions", url: "/blog/what-we-do/" }

customers:
  id: "customers"
  title: "Trusted by Businesses"
  intro: "A selection of the brands we build, manage and grow."
  # One entry per client. Screenshot in assets/img/customers/ (shown in grey, full colour on hover).
  # anchor = which part of the image to keep when cropping (Top keeps the site's logo/menu).
  items:
    - name: "Atmosphere Resorts and Spa"
      industry: "Luxury Resort"
      image: "img/customers/atmosphereresorts.jpg"
      url: "https://atmosphereresorts.com"
    - name: "Liquid Dumaguete"
      industry: "Boutique Hotel"
      image: "img/customers/liquiddumaguete.jpg"
      url: "https://liquiddumaguete.com"
    - name: "Instructor Development Philippines"
      industry: "Scuba Dive Center"
      image: "img/customers/instructordevelopmentphilippines.jpg"
      url: "https://instructordevelopmentphilippines.com"
    - name: "Dauin Tech Divers"
      industry: "Specialty Scuba Center"
      image: "img/customers/dauintechdivers.jpg"
      url: "https://dauintechdivers.com"

whyUs:
  id: "why-us"
  eyebrow: "Why us"
  title: "The Active Practitioner Edge"
  paragraphs:
    - "Our team is composed of elite, active professionals who are immersed daily in the digital industry’s front lines. We do not rely on outdated agency theory; we execute using the exact, real-time strategies, algorithm updates, and technological trends shaping today's market."
    - "We deliver the agility and personalized attention of a boutique firm, backed by the cutting-edge, enterprise-level expertise of industry insiders."

technology:
  id: "technology"
  title: "The technology we work with"
  # Scrolling logo strip (logos only). logo = file name in assets/icons/brands/ (without .svg).
  # Brands without a logo file show their name as text instead. name is also used as the hover label and for screen readers.
  items:
    - { name: "WordPress", logo: "wordpress" }
    - { name: "Shopify", logo: "shopify" }
    - { name: "Hugo", logo: "hugo" }
    - { name: "Divi Theme Builder", logo: "divi" }
    - { name: "MainWP", logo: "mainwp" }
    - { name: "SEOPress", logo: "seopress" }
    - { name: "GA4", logo: "googleanalytics" }
    - { name: "Google Tag Manager", logo: "googletagmanager" }
    - { name: "Google Ads", logo: "googleads" }
    - { name: "SEMrush", logo: "semrush" }
    - { name: "Ahrefs", logo: "ahrefs" }
    - { name: "Klaviyo", logo: "klaviyo" }
    - { name: "Mailchimp", logo: "mailchimp" }
    - { name: "Cloudflare", logo: "cloudflare" }
    - { name: "Google Cloud Platform", logo: "googlecloud" }
    - { name: "Proxmox", logo: "proxmox" }
    - { name: "Docker", logo: "docker" }
    - { name: "Tailscale", logo: "tailscale" }
    - { name: "Hermes Agent", logo: "hermes-agent" }
    - { name: "Claude", logo: "claude" }
    - { name: "Gemini", logo: "googlegemini" }
    - { name: "ChatGPT", logo: "openai" }
    - { name: "DeepSeek", logo: "deepseek" }

blog:
  id: "blog"
  title: "From the Blog"
  intro: "Insights on web infrastructure, search, and anything in between."
  count: 3

# The closing "See how we can help you" band (#contact) uses [cta] and [contact] in config/_default/params.toml
---
