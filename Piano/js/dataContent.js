const Audio = {};
const aCtx = new AudioContext();



const playSource = (name)=>{
    const source = aCtx.createBufferSource();
    source.buffer = Audio[name]
    source.connect(aCtx.destination)
    source.start(0);
}