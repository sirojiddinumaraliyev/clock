const hourArrow = document.querySelector('.h'),
    minArrow = document.querySelector('.m'),
    secArrow = document.querySelector('.s'),
    hourNum = document.querySelector('.hours'),
    minuteNum = document.querySelector('.minutes');

function clock() {
    let time = new Date(),
        minute = time.getMinutes(),
        second = time.getSeconds(),
        hour = time.getHours()
    minArrow.style = `transform:rotate(${minute * 6}deg)`
    secArrow.style = `transform:rotate(${second * 6}deg)`
    hourArrow.style = `transform:rotate(${hour * 30}deg)`

    setTimeout(() => {
        clock()
    }, 1000);
    hourNum.innerHTML = hour < 10 ? "0" + hour : hour
    minuteNum.innerHTML = minute < 10 ? "0" + minute : minute

}
clock()


const tabsItem = document.querySelectorAll('.tabsItem')
const tabsContent = document.querySelectorAll('.tabsContentItem')

tabsItem.forEach((item, index) => {
    item.addEventListener('click', function (e) {
        e.preventDefault()

        tabsItem.forEach(el => el.classList.remove('active'))
        tabsContent.forEach(el => el.classList.remove('active'))

        item.classList.add('active')
        tabsContent[index].classList.add('active')
    })
})











const btn = document.querySelector('.stopwatch__btn')
const hoursEl = document.querySelector('.stopwatch__hours')
const minutesEl = document.querySelector('.stopwatch__minutes')
const secondsEl = document.querySelector('.stopwatch__seconds')
const tabsSpan = document.querySelector('.tabsLink__span')
let hours = 0
let minutes = 0
let seconds = 0


let timer = null
let status = 'start' 

function stopwatch() {

    seconds++

    if (seconds === 60) {
        seconds = 0
        minutes++
    }

    if (minutes === 60) {
        minutes = 0
        hours++
    }

    hoursEl.innerHTML = hours
    minutesEl.innerHTML = minutes
    secondsEl.innerHTML = seconds

    timer = setTimeout(stopwatch, 1000)
}

btn.addEventListener('click', function () {

    if (status === 'start') {

        stopwatch()
        btn.innerHTML = 'stop'
        tabsSpan.classList.add('active')
        tabsSpan.classList.remove('active_clear')
        status = 'stop'

    } else if (status === 'stop') {

        clearTimeout(timer)
        btn.innerHTML = 'clear'
        tabsSpan.classList.remove('active')
        tabsSpan.classList.add('active_clear')
        status = 'clear'

    } else if (status === 'clear') {

        hours = 0
        minutes = 0
        seconds = 0

        hoursEl.innerHTML = 0
        minutesEl.innerHTML = 0
        secondsEl.innerHTML = 0

        btn.innerHTML = 'start'
        tabsSpan.classList.remove('active')
        tabsSpan.classList.remove('active_clear')
        status = 'start'
    }

})
