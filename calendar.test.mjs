import test from "node:test";
import assert from "node:assert/strict";
import {parseEvents,makeCalendar,foldLine} from "./calendar.mjs";
test("valid timed and all-day events, including leap day",()=>{
 const r=parseEvents("2027-01-05 | 09:00-10:30 | Maths, revision | Room 1\n2028-02-29 | all-day | Leap day");
 assert.equal(r.errors.length,0);assert.equal(r.events.length,2);assert.equal(r.events[1].end,"20280301");
 const ics=makeCalendar(r.events,new Date("2026-12-14T09:00:00Z"),()=>"test");
 assert.ok(ics.includes("SUMMARY:Maths\\, revision\r\n"));assert.ok(ics.includes("DTSTART:20270105T090000\r\n"));assert.ok(ics.includes("DTEND;VALUE=DATE:20280301\r\n"));
});
test("rejects impossible dates and reversed times",()=>{
 assert.equal(parseEvents("2027-02-29 | all-day | Test").errors.length,1);
 assert.equal(parseEvents("2027-01-05 | 10:00-09:00 | Test").errors.length,1);
 assert.equal(parseEvents("2027-01-05 | 09:00-10:00 | ").errors.length,1);
});
test("blank lines ignored",()=>assert.equal(parseEvents("\n \n").events.length,0));
test("folding uses UTF-8 byte lengths",()=>assert.ok(foldLine("SUMMARY:"+"漢".repeat(80)).split("\r\n").every(l=>new TextEncoder().encode(l).length<=75)));
