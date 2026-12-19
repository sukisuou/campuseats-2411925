export function formatCountdown(endTime){
    if(!endTime) return 'Ended'
    const diff = endTime - Date.now()
    if(diff <= 0) return 'Ended'

    //1000 milisecond is 1 second
    const hours = Math.floor((diff / (1000 * 60 * 60)))    //24 hours
    const minutes = Math.floor((diff / (1000 * 60)) % 60)   //60 minutes
    const seconds = Math.floor((diff / (1000)) % 60)

    const pad = (n) => String(n).padStart(2, '0')
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}