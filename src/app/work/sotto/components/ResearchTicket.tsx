import type { ReactNode } from 'react';
import { tickets } from '../content';

export function Ticket({children,stub,variant=''}:{children:ReactNode;stub:string;variant?:string}) {
  return <div className={'pass '+variant}><div className="slip">{children}</div><div className="stub">{stub}</div></div>
}
export function ResearchTickets() {
  return <div className="accounts">{tickets.map(([code,city,copy],i)=><Ticket key={code} stub={code+' / 0'+(i+1)}><div className="interview-heading"><div><small>FIELD TICKET &nbsp; / &nbsp; 0{i+1} OF 04</small><h3>{city}</h3></div><img className="interview-map" src={'/assets/work/sotto/maps/'+code+'.svg'} alt={code==='TSR'?'Schematic of the Trans-Siberian main railway route; not the interviewee’s exact itinerary':code==='VNM'?'Outline of Vietnam, country-level location':city+' locator map'} width={232} height={126}/></div><p>{copy}</p></Ticket>)}</div>
}
