let context: AudioContext | undefined

// A short, quiet tap, only triggered by a deliberate control activation.
export function playTap(){
  if(!window.AudioContext) return
  try {
    context ??= new AudioContext()
    if(context.state==='suspended') void context.resume().catch(()=>{})
    const now=context.currentTime
    const sound=context.createOscillator()
    const gain=context.createGain()
    sound.frequency.setValueAtTime(980,now)
    sound.frequency.exponentialRampToValueAtTime(330,now+0.045)
    gain.gain.setValueAtTime(0,now)
    gain.gain.linearRampToValueAtTime(0.055,now+0.002)
    gain.gain.exponentialRampToValueAtTime(0.0001,now+0.055)
    sound.connect(gain).connect(context.destination)
    sound.start(now)
    sound.stop(now+0.06)
  } catch {
    // Navigation still works when the browser blocks audio.
  }
}

// Two brief contacts and a damped plastic click from the rocker settling.
export function playSwitch(light:boolean){
  if(!window.AudioContext) return
  try {
    context ??= new AudioContext()
    const audio=context
    if(audio.state==='suspended') void audio.resume().catch(()=>{})
    const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*.11),audio.sampleRate)
    const samples=buffer.getChannelData(0)
    function contact(delay:number,pitch:number,strength:number){
      const start=Math.round(delay*audio.sampleRate)
      let previous=0
      for(let i=start;i<samples.length;i++){
        const t=(i-start)/audio.sampleRate
        const noise=Math.random()-.5
        const snap=(noise-previous)*Math.exp(-t*540)
        previous=noise
        const body=Math.sin(2*Math.PI*pitch*t)*Math.exp(-t*155)
        samples[i]+=strength*(snap+.43*body)
      }
    }
    contact(0,light?1500:1250,.13)
    contact(light?.024:.032,light?760:510,.32)
    contact(light?.032:.043,light?920:670,.065)
    const source=audio.createBufferSource()
    source.buffer=buffer
    source.connect(audio.destination)
    source.start()
  } catch {
    // Sound is optional even when audio playback is unavailable.
  }
}
