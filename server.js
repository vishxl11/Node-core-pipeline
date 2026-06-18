const http=require("http") ;
const fs=require("fs") ;
const {Worker}=require('node:worker_threads') ;



const server=http.createServer((req,res)=>{

    const worker=new Worker('./worker.js')  ;

    const stream=fs.createReadStream("input.txt",{
        highWaterMark:16 
    })

    stream.on('data',(chunk)=>{

        stream.pause() ;

                console.log(`Received chunk of ${chunk.length}`) ;
                console.log(`chunk : ${chunk}`)  ;

                const sab=new SharedArrayBuffer(chunk.length) ;
                const arr=new Uint8Array(sab) ;

                arr.set(chunk) ;

                worker.postMessage({sab,len:chunk.length}) ;

       worker.once('message',(msg)=>{
                    console.log(msg) ;
                const newchunk=Buffer.from(arr).toString() ;

        const flag=res.write(newchunk,()=>{
                 console.log("wrote the chunk to server") ;  
           
        })

         if(flag)
         {
             stream.resume() ;
         }

         if(!flag)
         {
             stream.pause() ;
         }

       })



      
    })

    res.on('drain',()=>{
        console.log("You can read and write again now") ;
        stream.resume() ;
    })

    stream.on('end',()=>{
        console.log("finished reading the text") ;
        worker.terminate();
        res.end('The End') ;
    })

}) ;



server.listen(8000) ;