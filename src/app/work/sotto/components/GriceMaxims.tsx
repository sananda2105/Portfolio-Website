import {notes} from '../content';
export default function Findings({index}:{index:number}) {
  return <>{notes[index].map(([title,copy])=><div key={title} className="finding"><h3>{title}</h3><p>{copy}</p></div>)}</>
}
