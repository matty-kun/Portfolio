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
