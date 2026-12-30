import {Howl,Howler} from 'howler';
let enabled=false,music,foreground=true,videoMode=false;
const effects={};
function sync(){Howler.mute(!enabled||!foreground);if(music){if(enabled&&foreground&&!videoMode){if(!music.playing())music.play();}else music.pause();}}
function init(){if(music)return;music=new Howl({src:['/audio/winter-loop.wav'],loop:true,volume:.4});for(const name of ['catch','warning','complete'])effects[name]=new Howl({src:['/audio/'+name+'.wav'],volume:.45});}
export const audio={
 unlock(){init();if(Howler.ctx?.state==='suspended')void Howler.ctx.resume();sync();},
 toggle(){enabled=!enabled;this.unlock();return enabled;},
 setForeground(value){foreground=value;if(!value)Object.values(effects).forEach(e=>e.stop());sync();},
 setVideoMode(value){videoMode=value;sync();},
 effect(name){if(enabled&&foreground){init();effects[name]?.play();}},
 dispose(){Howler.unload();music=null;},
};
