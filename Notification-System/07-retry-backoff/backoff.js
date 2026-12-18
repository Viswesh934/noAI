export function getRetryDelay(attempt){

    const base= 1000;
    const cap= 30000;

    const delay= Math.min(
        cap,
        base*Math.pow(2,attempt)
    )

    return Math.floor(Math.random()*delay)

}