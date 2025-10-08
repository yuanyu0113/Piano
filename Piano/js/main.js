const audios = {
'q':'1_01',
'w':'1_02',
'e':'1_03',
'r':'1_04',
't':'1_05',
'a':'1_06',
's':'1_07',
'd':'2_01',
'f':'2_02',
'g':'2_03',
'z':'2_04',
'x':'2_05',
'c':'2_06',
'v':'2_07',
'b':'3_01',
}
for (const key in audios) {
    const data = audios[key];
    const res = await fetch(`./radio/${data}.mp3`);
    Audio[data] = await aCtx.decodeAudioData(await res.arrayBuffer());
}

const Play = (key)=>{
    const element = $(`[data-key="${key}"]`)
    element.removeClass('active');
    if (!element.attr('class')?.includes('active')){
        setTimeout(()=>{
            element.addClass('active');
        },10)
    }
    playSource(audios[key])
}

const clickKey = (ev)=>{
    const element = ev.target.closest('[data-key]')
    if (!element)return;
    const data = $(element).data();
    Play(data.key)
}

window.addEventListener('keydown',ev=>Play(ev.key))

$('.btn').on('animationend',function (){
    $(this).removeClass('active');
})

window.addEventListener('touchstart',clickKey)
window.addEventListener('mousedown',clickKey)