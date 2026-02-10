setTimeout( ()=>console.log('terceiro'),2000)

function syncFunc() {
    console.log('first')
}

syncFunc()
console.log('second')