function parseEvents(input) {
 const events=[],errors=[];
 for(const [i,raw] of input.split(/\r?\n/).entries()){
  if(!raw.trim())continue;
  const p=raw.split("|").map(s=>s.trim()),fail=msg=>errors.push(`Line ${i+1}: ${msg}`);
  if(p.length<3||p.length>4||!p[2]){fail("Use date | time range or all-day | title | optional location.");continue;}
  const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(p[0]);
  if(!match){fail("Use YYYY-MM-DD.");continue;}
  const y=+match[1],m=+match[2],d=+match[3],date=new Date(Date.UTC(y,m-1,d));
  if(y<1900||y>9998||date.getUTCFullYear()!==y||date.getUTCMonth()!==m-1||date.getUTCDate()!==d){fail("Invalid date.");continue;}
  const basic=p[0].replace(/-/g,""),event={date:p[0],title:p[2],location:p[3]||""};
  if(p[1].toLowerCase()==="all-day"){
   date.setUTCDate(date.getUTCDate()+1);events.push({...event,time:"All day",start:basic,end:date.toISOString().slice(0,10).replace(/-/g,""),allDay:true});continue;
  }
  const t=/^([01]\d|2[0-3]):([0-5]\d)\s*-\s*([01]\d|2[0-3]):([0-5]\d)$/.exec(p[1]);
  if(!t){fail("Use 24-hour HH:MM-HH:MM or all-day.");continue;}
  const start=t[1]+t[2],end=t[3]+t[4];
  if(end<=start){fail("End time must be later on the same day.");continue;}
  events.push({...event,time:`${t[1]}:${t[2]}–${t[3]}:${t[4]}`,start:basic+"T"+start+"00",end:basic+"T"+end+"00",allDay:false});
 }
 return {events,errors};
}

function escapeText(s){return s.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");}

function foldLine(line){
 let out="",len=0;
 for(const ch of line){const c=ch.codePointAt(0),n=c<128?1:c<2048?2:c<65536?3:4;if(len+n>75){out+="\r\n ";len=1;}out+=ch;len+=n;}
 return out;
}

function makeCalendar(events,now=new Date(),id=()=>crypto.randomUUID()){
 const stamp=now.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
 const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//CalendarConvert//CalendarConvert 0.1//EN","CALSCALE:GREGORIAN"];
 for(const e of events){const type=e.allDay?";VALUE=DATE":"";
 lines.push("BEGIN:VEVENT","UID:"+id()+"@calendar-convert","DTSTAMP:"+stamp,"DTSTART"+type+":"+e.start,"DTEND"+type+":"+e.end,"SUMMARY:"+escapeText(e.title));if(e.location)lines.push("LOCATION:"+escapeText(e.location));lines.push("END:VEVENT");}
 return [...lines,"END:VCALENDAR"].map(foldLine).join("\r\n")+"\r\n";
}

export { parseEvents, makeCalendar, foldLine };
