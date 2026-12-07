/* Cancel by terminating this Worker; no fake completion on cancellation. */
importScripts('./scheduler.js');
self.onmessage=({data:m})=>{if(m?.type!=='solve')return;try{const result=self.TimetableScheduler.solve(m.data,m.options,progress=>self.postMessage({type:'progress',requestId:m.requestId,progress}));self.postMessage({type:'result',requestId:m.requestId,result});}catch(e){self.postMessage({type:'error',requestId:m.requestId,message:e.message});}};
