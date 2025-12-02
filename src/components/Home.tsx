import { links } from "./constants";
import Links from "./Links";

export default function Home() {
    return (

        <section className="grid h-screen place-content-center gap-2 bg-green-400">
            {links.map((link, i) => (
                <Links key={i}   >{link}</Links>
            ))}
        </section>
    )

}