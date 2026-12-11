import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Photo from "@/components/ui/Photo";
import type { MediaId } from "@/data/media";
import { resort } from "@/data/resort";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Dining: breakfast, lunch, high tea and dinner",
  description:
    "Food menu at Akash Lavish Resort near Mysore: South Indian breakfast, lunch with biryani, high tea and dinner.",
  path: "/dining",
  og: "dining",
});

interface Meal {
  name: string;
  tag: string;
  line: string;
  photo: MediaId;
  items: readonly string[];
}

const meals: readonly Meal[] = [
  {
    name: "Breakfast",
    tag: "Morning",
    line: "South Indian, hot from the steamer and the pan.",
    photo: "food-idli",
    items: [
      "Idli",
      "Vada",
      "Rice bath",
      "Kesari bath",
      "Bread omelette",
      "Bread & jam",
      "Fruit salad",
      "Tea & coffee",
    ],
  },
  {
    name: "Lunch",
    tag: "Midday",
    line: "A pot opened at the table, after a morning on the ropes.",
    photo: "food-biryani",
    items: [
      "Phulka",
      "Paneer gravy",
      "Gobi / baby corn",
      "White rice & rasam",
      "Ghee rice / chicken biryani",
      "Lemon chicken / chicken kabab / chicken pepper dry",
      "Ghee roast",
      "Veg salad",
      "Sweet",
    ],
  },
  {
    name: "High tea",
    tag: "Afternoon",
    line: "A pause while the light turns gold over the water.",
    photo: "food-hightea",
    items: ["Small bites on a tiered stand"],
  },
  {
    name: "Dinner",
    tag: "Night",
    line: "A long table after dark.",
    photo: "food-starters",
    items: [
      "Chapati",
      "Mixed vegetable curry",
      "Mushroom biryani",
      "White rice & rasam",
      "Chicken chops gravy",
      "Veg salad / fruit salad",
      "Sweet",
    ],
  },
];

export default function DiningPage() {
  return (
    <>
      <PageHero
        photo="/media/resort-mood-evening-row.webp"
        title="Our Menu"
        lead="Breakfast, lunch, high tea and dinner, with the lake close by."
        trail={[{ name: "Dining", path: "/dining" }]}
      />
      <section className="section dm">
        <ul className="wrap dm-menu">
          {meals.map((meal, i) => (
            <li key={meal.name} className="dm-dish">
              <div className="dm-plate">
                <Photo id={meal.photo} sizes="(max-width: 700px) 150vw, 720px" eager={i === 0} />
              </div>
              <div className="dm-text">
                <h2>{meal.name}</h2>
                <span className="dm-tag">{meal.tag}</span>
                <p className="dm-line">{meal.line}</p>
                <ul className="dm-items">
                  {meal.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="section dm-cta">
        <div className="wrap">
          <div className="dm-cta-card">
            <h2>Planning a meal?</h2>
            <p>
              Meals come with our activity packages, and Maison de Verre includes breakfast. Ask us
              about today&rsquo;s menu or any dietary needs.
            </p>
            <div className="dm-cta-actions">
              <Link href="/packages" className="dm-pill">
                Choose a package
              </Link>
              <a
                className="dm-pill dm-pill-line"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>
            <p className="dm-cta-call">
              Or call <a href={resort.phoneHref}>{resort.phone}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
