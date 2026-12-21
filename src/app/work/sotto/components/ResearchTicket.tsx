import type { ReactNode } from 'react';
import { tickets } from '../content';

export function Ticket({children,stub,variant=''}:{children:ReactNode;stub:string;variant?:string}) {
  return <div className={'pass '+variant}><div className="slip">{children}</div><div className="stub">{stub}</div></div>
}
export function ResearchTickets() {
  return <div className="accounts">{tickets.map(([code,city,copy],i)=><Ticket key={code} stub={code+' / 0'+(i+1)}><small>FIELD TICKET &nbsp; / &nbsp; 0{i+1} OF 04</small><h3>{city}</h3><p>{copy}</p></Ticket>)}</div>
}
