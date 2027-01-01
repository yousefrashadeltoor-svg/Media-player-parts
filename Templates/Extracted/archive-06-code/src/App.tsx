import { useState } from "react";

const asset = (name: string) => import.meta.env.BASE_URL + "assets/" + name + ".png";

const views = {
  years: {
    labels: ["2015", "2023", "2017", "2018", "2019", "2020", "2021", "2022", "2023"],
    images: [
      "916664d8db443b6e",
      "92adf58a706e0603",
      "6e819877d683648a",
      "82db2cd9b7237e00",
      "63da18b5de38b73a",
      "ef75366abfd12d81",
      "9d85d38a48c0a896",
      "e81113a2af4a2df6",
      "c0f43cd76e9f2555",
    ],
    columns: 3,
  },
  months: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"],
    images: [
      "ed2eb861a759ee2f",
      "7152b9fa6c36f479",
      "1cc7becd4f78eb1a",
      "d5a87f52fc1fd87a",
      "3e1e1178082fca4d",
      "9db61a4bedbfa367",
      "37cf0f523aeedd94",
      "b6498c7ad528354b",
      "847c1b482b22da85",
      "c0f43cd76e9f2555",
      "6170bd301a9a192e",
      "afd33b15ff95d4cc",
    ],
    columns: 4,
  },
  days: {
    labels: ["Sun", "Sun", "Sat", "Sat", "Fri", "Fri", "Thur", "Thur", "Wed", "Wed", "Tues", "Tues", "Mon", "Mon", "Mon"],
    images: [
      "9ce79be9331de72a",
      "8293120a13d6cf3f",
      "dfc7d7b1a0486dd6",
      "80fbb1e79ba80d71",
      "5d28b4955d854bb3",
      "cddf85a77a392328",
      "5d8bde9ed1548ccc",
      "ee62739f17b1b2ee",
      "7a17de277d11f052",
      "06cd595f945569ca",
      "ffafcdb1b2836f4f",
      "a9114df4165002b8",
      "46cf3ff1917c1604",
      "463c019678311a19",
      "afd33b15ff95d4cc",
    ],
    columns: 5,
  },
  all: {
    labels: ["12/2/23", "12/2/23", "12/2/23", "12/3/23", "12/3/23", "12/3/23", "12/4/23", "12/4/23", "12/4/23", "12/5/23", "12/5/23", "12/5/23", "12/6/23", "12/6/23", "12/6/23", "12/7/23", "12/7/23", "12/7/23"],
    images: [
      "cf53d190b131cb54",
      "b82e768fc9dc3a4f",
      "fe20ff4c637adb9e",
      "9ce79be9331de72a",
      "8293120a13d6cf3f",
      "dfc7d7b1a0486dd6",
      "80fbb1e79ba80d71",
      "5d28b4955d854bb3",
      "cddf85a77a392328",
      "5d8bde9ed1548ccc",
      "ee62739f17b1b2ee",
      "7a17de277d11f052",
      "06cd595f945569ca",
      "ffafcdb1b2836f4f",
      "a9114df4165002b8",
      "46cf3ff1917c1604",
      "463c019678311a19",
      "afd33b15ff95d4cc",
    ],
    columns: 6,
  },
} as const;

type View = keyof typeof views;

const tabs: { id: View; label: string }[] = [
  { id: "years", label: "Years" },
  { id: "months", label: "Months" },
  { id: "days", label: "Days" },
  { id: "all", label: "All Photos" },
];

function Gallery({
  view,
  compact,
  onExpand,
}: {
  view: View;
  compact: boolean;
  onExpand: () => void;
}) {
  const data = compact ? views.all : views[view];

  return (
    <div
      className={`gallery-shell ${compact ? "gallery-shell--compact" : ""}`}
      onMouseEnter={compact ? onExpand : undefined}
      style={{ "--columns": data.columns } as React.CSSProperties}
    >
      <div className="photo-grid">
        {data.images.map((image, index) => (
          <article className="photo-card" key={`${image}-${index}`}>
            <img src={asset(image)} alt="" />
            {!compact && <span>{data.labels[index]}</span>}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<View>("years");
  const [compact, setCompact] = useState(false);

  const selectView = (nextView: View) => {
    setCompact(false);
    setView(nextView);
  };

  return (
    <main className="app">
      <img className="room-background" src={asset("7b5630d418b6bd0e")} alt="" />
      <div className={`room-shade ${compact ? "room-shade--clear" : ""}`} />

      {compact ? (
        <Gallery view="all" compact onExpand={() => setCompact(false)} />
      ) : (
        <section className="gallery-stage" aria-label="Photo gallery">
          <Gallery view={view} compact={false} onExpand={() => {}} />
          <nav className="taskbar" aria-label="Gallery grouping">
            {tabs.map((tab) => (
              <button
                className={view === tab.id ? "active" : ""}
                key={tab.id}
                onClick={() => selectView(tab.id)}
                onMouseEnter={() => selectView(tab.id)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </section>
      )}

      {!compact && view === "all" && (
        <button
          aria-label="Minimize gallery"
          className="minimize-trigger"
          onClick={() => setCompact(true)}
          onMouseEnter={() => setCompact(true)}
          type="button"
        />
      )}
    </main>
  );
}
