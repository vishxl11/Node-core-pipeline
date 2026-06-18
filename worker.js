const {parentPort}=require('worker_threads') ;

parentPort.on('message',(message)=>{

    const sabArr=new Uint8Array(message.sab) ;
    const len=message.len ;

    for(let i=0;i<len;i++)
    {
         if(sabArr[i]>=97 && sabArr[i]<=122)
         {
             sabArr[i]-=32 ;
         }
    }

    parentPort.postMessage('Done') ;
})