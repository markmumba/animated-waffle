import Image from "next/image";
import type { Person } from "@/lib/data/cms";

/**
 * A portrait with the person's name and role. The photo has empty alt text:
 * the name and role are read out from the text right below it.
 */
export function PersonCard({ person, size = "large" }: { person: Person; size?: "large" | "small" }) {
  return (
    <article className={size === "small" ? "person person--small" : "person"}>
      <div className="portrait" aria-hidden="true">
        {person.photo ? (
          <Image
            src={person.photo}
            alt=""
            fill
            sizes={size === "small" ? "(max-width: 900px) 40vw, 180px" : "(max-width: 900px) 50vw, 25vw"}
          />
        ) : (
          <span>Photo to come</span>
        )}
      </div>
      <div>
        <h3>{person.name}</h3>
        <p>{person.role}</p>
      </div>
    </article>
  );
}
