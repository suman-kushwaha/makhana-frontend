import ProductCard from "../component/ProductCard";
import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Leaf, Package } from "lucide-react";
import MakhanaGallery from "../component/MakhanaGallery";
import OfferPopup from "../component/OfferPopup";
import TeamSection from "../component/TeamSection";
import ProcessVideo from "../component/ProcessVideo";
import "../App.css";
const products = [
  {
    id: 1,
    type: "wholesale",
    description: "A carefully graded mix of 4 and 6 Sutta makhana, offering different size varieties in one bulk selection. Suitable for wholesalers and food businesses.",
    name: "Mixed (4-6 Sutta) Premium Raw Makhana ",
    grade: "4-6 Sutta",
    size: "Mixed (Wholesale Grade)",
    priceRange: "₹1020 / kg",
    note: "Last lower price ₹950/kg",
    image: "/wholesale.5.jpeg",
  },
  {
    id: 2,
    type: "wholesale",
    description: "Small-sized makhana with a regular grade, suitable for bulk buyers looking for economical options for processing, roasting and repackaging.",
    name: "4 Sutta Raw Makhana ",
    grade: "4 Sutta",
    size: "Regular / Small",
    priceRange: "₹720 / kg",
    note: "Most common, daily use",
    image: "/wholesale.4.jpeg",
  },
  {
    id: 3,
    type: "wholesale",
    description: "Medium-sized makhana with a premium grade, ideal for snacking and retail packaging. Offers a balance between size and quality for discerning buyers.",
    name: "5 Sutta Raw Makhana ",
    grade: "5 Sutta",
    size: "Medium / Premium",
    priceRange: "₹1060 / kg",
    note: "Popular for snacking",
    image: "/wholesale.3.jpeg",
  },
  {
    id: 4,
    type: "wholesale",
    description: "Large-sized makhana with a premium grade, ideal for gifting and special occasions. Offers an exceptional taste and texture for discerning buyers.",
    name: "6 Sutta Large Size Raw Makhana ",
    grade: "6 Sutta",
    size: "Large / Premium",
    priceRange: "₹1190 / kg",
    note: "Ideal for gifting",
    image: "/wholesale.2.jpeg",
  },
  {
    id: 5,
    type: "wholesale",
    description: "High-grade makhana with a 7+ Sutta size, ideal for export and high-end market segments. Offers superior quality and taste for discerning customers.",
    name: " 7+ Sutta Raw Makhana ",
    grade: "7+ Sutta",
    size: "Jumbo / Export Quality",
    priceRange: "₹1500 - ₹1700 / kg",
    note: "Expor & high-end market",
    image: "/wholesale.1.jpeg",
  },
  {
    id: 6,
    type: "retail",
    name: "6 Sutta Makhana",
    flavor: "Premium",
    weight: "250g",
    price: 370,
    originalPrice: 599,
    bestseller: true,
    image: "/packaging.png",
  },
  {
    id: 7,
    type: "retail",
    name: "5 Sutta Makhana",
    flavor: "Premium",
    weight: "250g",
    price: 320,
    originalPrice: 529,
    bestseller: true,
    image: "/packaging.png",
  },
  {
    id: 8,
    type: "retail",
    name: "4 Sutta Makhana",
    flavor: "Premium",
    weight: "250g",
    price: 220,
    originalPrice: 499,
    bestseller: true,
    image: "/packaging.png",
  },
  {
    id: 9,
    type: "retail",
    name: "Mix Makhana",
    flavor: "Mixed",
    weight: "250g",
    price: 280,
    originalPrice: 350,
    bestseller: false,
    image: "/packaging.png"
  }
];
function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
        else {
          entry.target.classList.remove("is-visible");
        }
      });
    }, {
      threshold: 0.15,
    });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
export default function Home() {
  useScrollReveal();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(() => {
    const requestedCategory = searchParams.get("category");
    return ["all", "retail", "wholesale"].includes(requestedCategory)
      ? requestedCategory
      : "all";
  });
  useEffect(() => {
    const requestedCategory = searchParams.get("category");
    if (["all", "retail", "wholesale"].includes(requestedCategory)) {
      setCategory(requestedCategory);
    }
  }, [searchParams]);
  const heroRef = useRef(null);
  const productsRef = useRef(null);
  const enquiryRef = useRef(null);
  const storyRef = useRef(null);
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": products.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": `${p.name} ${p.grade || p.size || ''}`.trim(),
      "url": `https://veenuts.com/#product-${p.id}`
    }))
  };
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      if (enquiryRef.current &&
        scrollPos >= enquiryRef.current.offsetTop) {
        window.dispatchEvent(new CustomEvent("sectionChange", { detail: "enquiry" }));
      }
      else if (storyRef.current && scrollPos >= storyRef.current.offsetTop) {
        window.dispatchEvent(new CustomEvent("sectionChange", { detail: "about" }));
      }
      else if (productsRef.current &&
        scrollPos >= productsRef.current.offsetTop) {
        window.dispatchEvent(new CustomEvent("sectionChange", { detail: "products" }));
      }
      else {
        window.dispatchEvent(new CustomEvent("sectionChange", { detail: "home" }));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    const handleScrollToSection = (e) => {
      const offset = -100;
      let ref = null;
      if (e.detail === "about")
        ref = storyRef;
      if (e.detail === "enquiry")
        ref = enquiryRef;
      if (e.detail === "products")
        ref = productsRef;
      if (ref?.current) {
        const y = ref.current.getBoundingClientRect().top +
          window.pageYOffset +
          offset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    };
    window.addEventListener("scrollToSection", handleScrollToSection);
    return () => window.removeEventListener("scrollToSection", handleScrollToSection);
  }, []);
  const handleCategoryClick = (selectedCategory) => {
    // Apply the selected product filter
    setCategory(selectedCategory);
    // Scroll to the Products section
    if (productsRef.current) {
      const yOffset = -100;
      const y = productsRef.current.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };
  const [enquiry, setEnquiry] = useState({
    name: "",
    company: "",
    city: "",
    volume: "",
    mobile: "",
    email: "",
  });
  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    const { name, company, city, volume, mobile, email } = enquiry;
    if (!name || !company || !city || !volume || !mobile || !email) {
      alert("Please fill all fields before submitting.");
      return;
    }
    const message = `
Bulk Enquiry:
Name: ${name}
Company: ${company}
City: ${city}
Order Volume: ${volume}
Mobile: ${mobile}
Email: ${email}
  `;
    const whatsappURL = `https://wa.me/919871437317?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEnquiry((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const filteredProducts = category === "all"
    ? products
    : products.filter(p => p.type === category);
  return (<div>
    <script type="application/ld+json">
      {JSON.stringify(productSchema)}
    </script>



    {/* Hero Section */}
    <section ref={heroRef} className="relative min-h-[88vh] overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center animate-hero-bg" style={{ backgroundImage: "url('/makhana-bowl1.jpeg')" }} />

      {/* Dark + soft overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-[88vh] flex items-center">
        <div className="max-w-2xl py-20 scroll-reveal">

          {/* Small Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6 ">
            <Leaf className="w-4 h-4 text-green-300" />
            Premium Indian Superfood
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white ">
            Premium Makhana.
            <span className="block text-green-300">
              Made for Better Snacking.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg md:text-xl leading-8 text-white/80 max-w-xl  ">
            Carefully selected makhana sourced from trusted farmers,
            processed with care and brought to you for healthier,
            crunchier snacking.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4 ">

            <button onClick={() => handleCategoryClick("retail")} className="group inline-flex items-center gap-2 bg-green-500 text-white px-7 py-3.5 rounded-full font-medium shadow-lg hover:bg-green-700 hover:-translate-y-1 transition-all duration-300">
              Shop Retail Products
              <span className="group-hover:translate-x-1 transition">
                →
              </span>
            </button>

            <button onClick={() => handleCategoryClick("wholesale")} className="group inline-flex items-center gap-2 bg-orange-600 border border-white/30 text-white px-7 py-3.5 rounded-full font-medium hover:bg-white hover:text-gray-900 hover:-translate-y-1 transition-all duration-300">
              Shop Wholesale Products
              <span className="group-hover:translate-x-1 transition">
                →
              </span>
            </button>

          </div>

          {/* Trust Points */}
          <div className="mt-10 pt-6 border-t border-white/20 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/75 -500">

            <div className="flex items-center gap-2">
              <span className="text-green-300">✓</span>
              Premium Quality
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-300">✓</span>
              Direct from Farmers
            </div>

            <div className="flex items-center gap-2">
              <span className="text-green-300">✓</span>
              Retail & Wholesale
            </div>

          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/10 to-transparent" />
    </section>


    {/* Our Story */}
    <section ref={storyRef} className="py-16 bg-gradient-to-b from-gray-100 to-white">
      <div className="max-w-7xl scroll-reveal mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

        {/* Left - Image */}
        <div className="h-[380px] sm:h-[420px] lg:h-[440px]
                 rounded-xl overflow-hidden
                 bg-cover bg-center bg-no-repeat
                 border border-gray-300
                 shadow-xl shadow-black/20" style={{ backgroundImage: "url('/whtWeDo.jpg')" }}>
        </div>

        {/* Right - Content */}
        <div>

          {/* Story Heading Card */}
          <div className="inline-flex items-center gap-3 mb-5
                   px-5 py-3 rounded-2xl
                   bg-white border border-green-100
                   shadow-md shadow-green-900/10
                   hover:-translate-y-1 hover:shadow-lg
                   transition-all duration-300">
            <span className="w-10 h-10 rounded-xl bg-green-100
                     flex items-center justify-center">
              <Leaf className="w-5 h-5 text-green-700" />
            </span>

            <div>
              <p className="text-xs uppercase tracking-[0.25em]
                        font-semibold text-green-600">
                Discover
              </p>

              <h2 className="text-2xl md:text-3xl font-bold
                         tracking-tight text-gray-800 leading-none">
                Our Story
              </h2>
            </div>
          </div>

          {/* Story Text */}
          <p className="text-base scroll-reveal md:text-lg text-gray-600
                    leading-8 mb-6 font-normal">
            HSSM FOODS PRIVATE LIMITED sources handpicked makhana from trusted
            farmers in Bihar and processes them in hygienic facilities to deliver
            crunchy, nutritious snacks to customers across India and abroad.
            Veenuts is a health-focused snacking brand under HSSM Enterprises,
            dedicated to offering premium quality makhana (foxnuts).
          </p>

          <p className="text-base md:text-lg text-gray-600
                    leading-8 mb-7">
            We are committed to creating value for farmers, consumers and
            retailers by transforming traditional Indian superfoods into
            modern, guilt-free snacks.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-5">

            <div className="flex items-start gap-3">
              <span className="bg-orange-100 text-green-700 p-2 rounded-lg">
                ✔
              </span>

              <div>
                <Leaf className="text-green-600 mb-2 w-5 h-5" />
                <p className="font-semibold text-gray-900">
                  100% Natural
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  No preservatives
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="bg-green-100 text-green-700 p-2 rounded-lg">
                🏭
              </span>

              <div>
                <Package className="text-orange-600 mb-2 w-5 h-5" />
                <p className="font-semibold text-gray-900">
                  Hygienic Processing
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Modern facilities
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="bg-green-100 text-green-700 p-2 rounded-lg">
                🌱
              </span>

              <div>
                <p className="font-semibold text-gray-900">
                  Sustainably Sourced
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Support local farmers
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="bg-orange-100 text-green-700 p-2 rounded-lg">
                🧪
              </span>

              <div>
                <p className="font-semibold text-gray-900">
                  Lab Tested
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Quality assured
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>





    {/* Divider here */}
    <div className="overflow-hidden leading-none">
      <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0V46.29c47.29,22,98.57,29.05,146,17C230.67,47,284,6,339,1.3c54.92-4.7,104,23.6,158,37.7,54,14.1,113,14.1,167,0s103-42.4,158-46.1c54.92-3.7,104,14.8,158,28.9,54,14.1,113,14.1,167,0s103-42.4,158-46.1V0Z" fill="#d1fae5" className="animate-pulse"></path>
      </svg>
    </div>

    {/* Our Mission */}

    <section className="relative overflow-hidden bg-gradient-to-br from-[#f4f8f1] via-white to-[#eef5e9] px-6 py-16 md:px-16 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Right: Mission image */}
        <div className="scroll-reveal">
          <div className="relative mx-auto max-w-xl">
            <div className="absolute -inset-3 rounded-2xl bg-green-200/50 blur-xl" />
            <img src="/ourMission.jpg" alt="Premium makhana, representing Veenuts’ mission for healthier snacking" className="relative h-[300px] w-full rounded-2xl object-cover shadow-xl sm:h-[380px] lg:h-[460px]" loading="lazy" />
          </div>
        </div>

        {/* Left: Mission content */}
        <div className="scroll-reveal">
          <p className="mb-3 text-s font-semibold uppercase tracking-[0.28em] text-green-700">
            What Drives Us
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#263c50] md:text-4xl">
            Our Mission
          </h2>
          <div className="mt-4 h-[3px] w-14 rounded-full bg-green-600" />

          <p className="mt-7 leading-8 text-gray-700">
            <span className="font-semibold text-[#263c50]">
              Driven by our motto — “Live The Green Life”
            </span>{" "}
            — we envision u
            as a household name for wellness snacking in India and beyond.
          </p>

          <p className="mt-4 leading-8 text-gray-700">
            Our mission is to make makhana the preferred healthy snack by delivering premium-quality products that combine taste, nutrition, and trust.
          </p>

          <ul className="mt-7 space-y-4 text-sm leading-6 text-gray-700 md:text-base">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 text-lg" aria-hidden="true">🌱</span>
              <span><strong className="text-[#263c50]">Promoting Healthy Living</strong> – Natural, roasted, guilt-free snacks.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 text-lg" aria-hidden="true">🤝</span>
              <span><strong className="text-[#263c50]">Empowering Farmers</strong> – Supporting local farmers and fair sourcing.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 text-lg" aria-hidden="true">🏭</span>
              <span><strong className="text-[#263c50]">Ensuring Quality</strong> – Hygienic processing and premium packaging.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 text-lg" aria-hidden="true">🌍</span>
              <span><strong className="text-[#263c50]">Expanding Globally</strong> – Taking India’s superfood worldwide.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 text-lg" aria-hidden="true">💡</span>
              <span><strong className="text-[#263c50]">Innovation</strong> – New flavours and modern packaging.</span>
            </li>
          </ul>
        </div>


      </div>
    </section>

    {/* Health Benefits */}
    <section className="bg-gray-50 px-6 py-12 md:px-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        {/* Left: Image */}
        <div className="scroll-reveal">
          <img src="/processing.jpeg" alt="Makhana processing and preparation" className="h-[280px] w-full rounded-xl object-cover shadow-lg sm:h-[360px]" loading="lazy" />
        </div>

        {/* Right: Benefits */}
        <div className="scroll-reveal">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Health Benefits
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "High in Protein ⚡",
                desc: "Supports muscle growth and keeps you full longer.",
              },
              {
                title: "Low in Calories",
                desc: "A guilt-free snack for everyday cravings.",
              },
              {
                title: "Gluten Free",
                desc: "Safe for gluten-sensitive diets.",
              },
              {
                title: "Low Glycemic Index ⚖️",
                desc: "Helps manage blood sugar levels.",
              },
              {
                title: "Vegan Friendly 🌿",
                desc: "Plant-based and suitable for vegan diets.",
              },
              {
                title: "Brain booster 🧠",
                desc: "High in antioxidants, improve memory.",
              },
            ].map((item) => (<div key={item.title} className="rounded-xl border border-gray-200 bg-white p-5 shadow-md shadow-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                {item.title}
              </h3>
              <p className="text-sm leading-6 text-gray-600">
                {item.desc}
              </p>
            </div>))}
          </div>
        </div>
      </div>
    </section>
    <div className="overflow-hidden leading-none">
      <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0,0V46.29c47.29,22,98.57,29.05,146,17C230.67,47,284,6,339,1.3c54.92-4.7,104,23.6,158,37.7,54,14.1,113,14.1,167,0s103-42.4,158-46.1c54.92-3.7,104,14.8,158,28.9,54,14.1,113,14.1,167,0s103-42.4,158-46.1V0Z" fill="#d1fae5" className="animate-pulse"></path>
      </svg>
    </div>


    <section
      className="px-5 md:px-10 lg:px-16 py-16 md:py-20"
      style={{ backgroundColor: "#f7f7ee" }}
    >
      <div className="max-w-6xl mx-auto scroll-reveal">

        {/* SECTION HEADING */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-semibold text-green-700 tracking-tight mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: "900",
            }}
          >
            What We Do
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            At HSSM FOODS PRIVATE LIMITED, we deliver premium makhana
            products from farm to table, focusing on quality, hygiene,
            and taste.
          </p>
        </div>

        {/* VIDEO + FLOATING CONTENT */}
        <div className="flex flex-col gap-0">

          {/* VIDEO */}
          <div
            className="
             relative z-0
             w-full h-auto sm:h-[360px]
             rounded-2xl overflow-hidden
             md:h-[480px]
             lg:h-[680px]
             shadow-xl shadow-black/20
"
          >
            <ProcessVideo />
          </div>

          {/* FLOATING CONTENT CARD */}
          <div
            className="
                relative z-10
  w-full
  mt-5
  bg-white
  rounded-2xl
  border border-gray-200
  shadow-[0_15px_40px_rgba(0,0,0,0.12)]
  p-6 sm:p-8 md:p-10
"
          >

            <span className="text-xs font-semibold tracking-[3px] text-[#b58a45]">
              OUR EXPERTISE
            </span>

            <h3 className="text-2xl md:text-3xl font-semibold text-[#263c50] mt-3 mb-3">
              From Farm to Every Table
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              We bring together every step of the makhana journey,
              ensuring quality and care from sourcing to distribution.
            </p>

            {/* EXPERTISE POINTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              {[
                {
                  number: "01",
                  title: "Sourcing & Farming",
                  description: "Direct farmer partnerships",
                },
                {
                  number: "02",
                  title: "Processing & Grading",
                  description: "Hygienic cleaning and roasting",
                },
                {
                  number: "03",
                  title: "Wholesale Distribution",
                  description: "Bulk supply across India",
                },
                {
                  number: "04",
                  title: "Private Labeling & B2B",
                  description: "Custom branding solutions",
                },
                {
                  number: "05",
                  title: "Export & Logistics",
                  description: "Expanding and growing globally",
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="
                group
                rounded-xl
                border border-gray-200
                bg-[#fafaf7]
                px-4 py-4
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-md
                hover:border-orange-200
              "
                >
                  <div className="flex items-start gap-3">

                    <span className="text-xs font-semibold text-[#b58a45] mt-1">
                      {item.number}
                    </span>

                    <div>
                      <h4 className="text-sm font-medium text-[#263c50]">
                        {item.title}
                      </h4>

                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>



    {/* Featured Products */}
    <div ref={productsRef} className="pt-16"></div>


    <div className="mb-9">

      {/* Section Heading */}
      <div className="text-center mb-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#b18a4a] font-semibold mb-2">
          Discover Veenuts
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#263c50]">
          Explore Our Collection
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Quality makhana, made for every need
        </p>
      </div>

      {/* Floating Glass Filter */}
      <div className="flex justify-center">
        <div className="relative inline-flex items-center gap-1 p-1.5
      rounded-full bg-white/40 backdrop-blur-xl
      border border-white/70
      shadow-[0_8px_30px_rgba(38,60,80,0.10)]">

          {[
            { id: "all", label: "All Products" },
            { id: "retail", label: "Retail" },
            { id: "wholesale", label: "Wholesale" },
          ].map((item) => (<button key={item.id} onClick={() => setCategory(item.id)} className={`relative z-10 px-5 sm:px-7 py-3
            rounded-full text-xs sm:text-sm font-semibold
            whitespace-nowrap transition-all duration-300
            ${category === item.id
              ? "bg-[#263c50] text-white shadow-[0_4px_15px_rgba(38,60,80,0.25)]"
              : "text-[#536273] hover:text-[#263c50] hover:bg-white/50"}`}>
            {item.label}
          </button>))}

        </div>
      </div>
    </div>


    <section className="py-16 ">

      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Featured Products By Size
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (<ProductCard key={product.id} product={product} />))}
        </div>
      </div>
    </section>

    {/* PRODUCT INFORMATION CARDS */}
    <div className="mt-3 space-y-2">

      {/* Return Policy */}
      <div className="flex items-start gap-3 rounded-xl border border-[#eee5d8] bg-[#faf8f1] p-3">
        <span className="text-xl">📦</span>

        <div>
          <h4 className="text-[13px] font-semibold text-[#263c50]">
            We don't take this product back
          </h4>

          <p className="mt-1 text-[13px] leading-[17px] text-gray-500">
            This product is non-returnable to ensure every customer receives a fresh, unused item.
          </p>
        </div>
      </div>

      {/* Price Information */}
      <div className="flex items-start gap-3 rounded-xl border border-[#e5e9df] bg-[#f5f8f2] p-3">
        <span className="text-xl">💰</span>

        <div>
          <h4 className="text-[13px] font-semibold text-[#263c50]">
            Price Information
          </h4>

          <p className="mt-1 text-[13px] leading-[17px] text-gray-500">
            MRP may vary by batch. Any additional packaging, handling, shipping or delivery charges will be clearly disclosed before purchase.
          </p>
        </div>
      </div>

    </div>
    <TeamSection />


    {/*why to choose us */}
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl scroll-reveal mx-auto px-4 text-center">

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold font-serif text-orange-500 tracking-tight">
            Why Choose Us
          </h2>

          <div className="mt-3 flex justify-center">
            <span className="w-12 h-[2px] bg-green-600 rounded-full"></span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {[
            {
              title: "Premium Quality",
              desc: "Carefully selected makhana ensuring top quality."
            },
            {
              title: "Direct From Farmers",
              desc: "Sourced directly from trusted farmers in Bihar."
            },
            {
              title: "Pan India Supply",
              desc: "Reliable delivery across India and export ready."
            }
          ].map((item, index) => (<div key={index} className="p-6 rounded-xl bg-white border border-gray-200 
      shadow-lg shadow-black/10 
      hover:-translate-y-2 hover:shadow-xl 
      transition-all duration-300 cursor-pointer">
            <h3 className="font-semibold text-lg mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm">
              {item.desc}
            </p>
          </div>))}

        </div>

      </div>
    </section>
    {/* Testimonial */}
    <section className="py-16 bg-white">
      <div className="max-w-7xl scroll-reveal mx-auto px-4 text-center ">

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-orange-500 tracking-tight">
            What Our Clients Says
          </h2>

          <div className="mt-3 flex justify-center">
            <span className="w-12 h-[2px] bg-green-600 rounded-full"></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {[
            {
              text: "Great quality makhana and very reliable supply.",
              name: "Retailer, Delhi"
            },
            {
              text: "Packaging and pricing are excellent.",
              name: "Distributor, Mumbai"
            }
          ].map((item, index) => (<div key={index} className="p-6 rounded-xl bg-white border border-gray-200 
      shadow-lg shadow-black/10 
      hover:-translate-y-2 hover:shadow-xl 
      transition-all duration-300 cursor-pointer">
            <p className="text-gray-600 italic">
              "{item.text}"
            </p>
            <p className="mt-3 font-medium text-gray-800">
              — {item.name}
            </p>
          </div>))}

        </div>
      </div>
    </section>


    {/* Distributors & Bulk Buyers */}
    <section ref={enquiryRef} className="py-12 md:py-20 px-5 md:px-10">

      {/* Outer Floating Card */}
      <div className="
    max-w-7xl mx-auto
    rounded-[28px]
    bg-gradient-to-br from-orange-200 to-orange-100
    border border-orange-200/80
    shadow-[0_12px_30px_rgba(80,50,20,0.18)]
    px-6 py-10
    md:px-12 md:py-14
    lg:px-16 lg:py-16
  ">

        <div className="scroll-reveal grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-700 mb-4">
              Distributors & Bulk Buyers
            </h2>

            <p className="text-gray-600 mb-5 leading-relaxed">
              We would love to hear from you whether you are a wholesaler,
              retailer, distributor or customer. We are here to assist you
              with all your makhana product needs. We supply bulk quantities
              with private-labeling options. Fill the form and our sales team
              will get back to you within 24 hours.
            </p>

            <ul className="text-gray-700 space-y-3">
              <li>• Minimum order: 100kg</li>
              <li>• Custom packaging available</li>
              <li>• Export-ready consignments</li>
            </ul>
          </div>

          {/* Inner Floating Form Card */}
          <div className="
        border border-white/80
        rounded-2xl
        p-6 md:p-8
        bg-white
        shadow-[0_12px_28px_rgba(0,0,0,0.16)]
        hover:shadow-[0_16px_35px_rgba(0,0,0,0.20)]
        transition-all duration-300
      ">
            <form onSubmit={handleEnquirySubmit} className="space-y-4">

              <input type="text" name="name" placeholder="Name"
                value={enquiry.name} onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

              <input type="text" name="company" required placeholder="Company"
                value={enquiry.company} onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

              <input type="text" name="city" required placeholder="City"
                value={enquiry.city} onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

              <input type="number" name="volume" required placeholder="Order Volume (kg)"
                value={enquiry.volume} onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

              <input type="tel" name="mobile" required placeholder="Mobile"
                value={enquiry.mobile} onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

              <input type="email" name="email" required placeholder="Email"
                value={enquiry.email} onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

              <button type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition font-medium shadow-md">
                Submit Enquiry
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>


    <><a href="https://wa.me/919871437317?text=Hi%2C%20I%20am%20interested%20in%20your%20makhana%20products." target="_blank" rel="noreferrer" className="fixed bottom-5 right-5  p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 z-50">
      <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-8 h-8" />
    </a><MakhanaGallery /><OfferPopup /></>
  </div>);
}

