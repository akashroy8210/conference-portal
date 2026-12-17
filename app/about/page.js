import Image from "next/image";
import PageHero from "@/components/PageHero";
import { asset } from "@/content/conference";

export const metadata = { title: "About Us" };

const sections = [
  {
    title: "About IIT Guwahati",
    img: "/IIT-Guwahati-1.jpg",
    body: [
      "Established in 1994, the Indian Institute of Technology Guwahati is a premier technical institution situated on a sprawling 285-hectare riverside campus in Northeast India. It offers a comprehensive range of programs across engineering, science, healthcare, and management, supported by world-class infrastructure and state-of-the-art research facilities. By bridging academic excellence with regional development, the institute has become a vital hub for innovation and advanced learning.",
      "As of early 2026, IIT Guwahati continues to maintain its elite status, ranking 7th in Engineering and 11th Overall in the NIRF 2025 rankings. Globally, it has climbed to 334th in the QS World University Rankings 2026 and holds a prestigious position in the 801–1000 band of the Times Higher Education World University Rankings 2025. The institute remains a global leader in sustainability, specifically recognized for its contributions to affordable energy and infrastructure innovation.",
    ],
  },
  {
    title: "About NIT Warangal",
    body: [
      "National Institute of Technology Warangal, formerly known as Regional Engineering College was established in the year 1959. Over the years it has developed into a premier institute of higher learning and is ranked among the top technical education institutions in India. There are 14 Departments offering eight undergraduate and 32 post-graduate programmes besides doctoral programmes. About 5000 students across the country and about 500 international students study on the campus. It is a fully residential campus sprawling over 250 acres with excellent infrastructure in the form of state of the art laboratories, library, seminar halls, and guest houses and laboratories.",
    ],
  },
  {
    title: "About NIT Kurukshetra",
    body: [
      "National Institute of Technology Kurukshetra, formerly known as Regional Engineering College Kurukshetra, was established in 1963. It was upgraded to a National Institute of Technology in 2002 and is an Institute of National Importance under the NIT Act, 2007. The institute offers undergraduate, postgraduate and doctoral programmes across engineering, science, management and humanities.",
    ],
  },
  {
    title: "About the Department of EEE, IIT Guwahati",
    body: [
      "The Department of Electronics & Electrical Engineering (EEE) is one of the leading departments at IIT Guwahati, known for its academic excellence, cutting-edge research and innovation. The department offers a dynamic environment for learning and discovery with state-of-the-art laboratories and experienced faculty.",
      "Its programs span undergraduate, postgraduate and doctoral levels, with specializations in areas such as Power Systems, Control & Automation, Signal Processing, VLSI, Embedded Systems, Communication and more. The department actively collaborates with industries and research organizations to address real-world challenges and drive technological advancements.",
    ],
  },
  {
    title: "About the Department of ECE, NIT Warangal",
    body: [
      "The Department of Electronics and Communication Engineering is one of the country’s largest ECE departments among all NITs in India and one of the largest National Institute of Technology, Warangal (NITW) departments. The ECE Department at NITW has an international reputation for excellence in teaching, research and service. With excellent laboratory facilities and dedicated faculty, the department of ECE offers a broad range of programs that include undergraduate (B.Tech) and postgraduate (M.Tech) in Embedded & Machine Learning System, VLSI System Design, Advanced Communication Systems and research (PhD) programs. Some of the recent sponsored project undertaken by the department includes Radar Emitter Identification using Neural Networks sponsored by DLRL, Hyderabad and Special Manpower Development in VLSI sponsored by MIT-Govt. of India.",
    ],
  },
  {
    title: "About Guwahati",
    img: "/10-kamakhya-temple-guwahati-dispur-assam-city-hero-new.jpg",
    body: [
      "Guwahati, the largest city of Assam, lies on the southern bank of the Brahmaputra and is the gateway to Northeast India. It is served by Lokpriya Gopinath Bordoloi International Airport and Guwahati Railway Station. The city is known for the Kamakhya Temple on Nilachal Hill, Umananda Island in the Brahmaputra, and its access to Kaziranga National Park and the hills of Meghalaya.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" lead="The institutes, departments and city behind SEISCON 2027." />
      {sections.map((s, i) => (
        <section className={`section${i % 2 ? " white" : ""}`} key={s.title}>
          <div className="wrap two reveal">
            <h2>{s.title}</h2>
            <div className="prose">
              {s.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
              {s.img && (
                <Image src={asset(s.img)} alt="" width={960} height={540} sizes="(max-width: 900px) 100vw, 760px"
                  style={{ width: "100%", height: "auto", borderRadius: 10, marginTop: 8 }} />
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
