/*
I want the layout to be simple a view for current snippets, 
a playground to test and log events via snippets
i want a button that will open up the snippet creation window
for now snippet will have some basic formatting and a play json option for workflow with custom xml tags
basic formatting means adding tags headings date or created at timestamp  bullets and todo kind of lists and emojis (really important)

*/


// import Image from "next/image";
// import db 
import db from "../database_sqlite/dbcon";

export default function Home() {
  let sni = db.prepare("select * from snippets;").all()
  return (
    <>
    {sni.map(s => (
        <div key={s.id}>{s.name}</div>
      ))}
    </>
  );
}
