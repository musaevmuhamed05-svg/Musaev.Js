const texts = {
    ru: [
        `Каждый человек хотя бы раз в жизни задумывался о том, как устроен окружающий мир. Мы каждый день узнаём что-то новое, знакомимся с интересными людьми, изучаем технологии и открываем для себя удивительные возможности. Современный мир постоянно меняется, поэтому очень важно развиваться, получать новые знания и не бояться пробовать что-то необычное. Успех приходит к тем, кто умеет ставить перед собой цели, настойчиво работать и не сдаваться после первых неудач.

        Компьютеры и интернет стали важной частью нашей повседневной жизни. С их помощью люди общаются, учатся, работают, создают проекты и находят необходимую информацию. Однако технологии требуют внимательного и разумного использования. Важно не забывать об отдыхе, спорте, прогулках и живом общении с друзьями. Правильное распределение времени помогает человеку сохранять энергию и добиваться лучших результатов.

        Каждый день предоставляет новые возможности для развития. Даже небольшие шаги постепенно приводят к большим достижениям. Главное — постоянно двигаться вперёд, учиться на собственных ошибках и верить в свои силы.`,

        `Однажды ранним утром небольшой город проснулся после сильного ночного дождя. Улицы блестели от капель воды, деревья медленно покачивались на ветру, а первые солнечные лучи освещали крыши домов. Люди спешили на работу и учёбу, открывались магазины, возле остановок собирались пассажиры. Начинался обычный день, который для каждого мог стать особенным.

        В одном из домов жил молодой человек, который мечтал создать собственный компьютерный проект. Он много времени проводил за изучением программирования, читал книги, смотрел обучающие материалы и постоянно практиковался. Иногда у него ничего не получалось, программы выдавали ошибки, а некоторые задачи казались слишком сложными. Но он понимал, что любые большие достижения начинаются с маленьких шагов.

        Спустя несколько месяцев его старания принесли результат. Он закончил первый полноценный проект, показал его друзьям и получил полезные советы. Это помогло ему понять, что обучение никогда не заканчивается, а настоящий успех зависит от терпения, интереса и постоянной практики.`,

        `Здоровый образ жизни играет важную роль в жизни каждого человека. Регулярная физическая активность помогает укреплять организм, улучшает настроение и повышает работоспособность. Даже обычная прогулка на свежем воздухе может положительно повлиять на самочувствие. Не менее важно правильно питаться, соблюдать режим сна и находить время для отдыха.

        Многие люди считают, что для достижения хороших результатов необходимо сразу менять все свои привычки. На самом деле гораздо эффективнее начинать постепенно. Например, можно ежедневно уделять несколько минут зарядке, пить больше воды, чаще гулять и ограничивать время, проведённое перед экраном. Со временем небольшие изменения становятся полезной частью повседневной жизни.

        Важно помнить, что каждый человек развивается в собственном темпе. Не нужно сравнивать себя с другими или ожидать мгновенных результатов. Постоянство и разумный подход помогают достигать поставленных целей и сохранять мотивацию на протяжении долгого времени.`
    ],

    en: [
        `Every person has dreams and goals that they want to achieve in life. Some people want to become successful programmers, others dream about travelling around the world, building a business, or helping their families. No matter what a person wants to achieve, the most important thing is to keep learning and moving forward. Success rarely comes immediately, and every difficult situation can become an opportunity to gain experience.

        Technology has changed the way people communicate, study, and work. Computers allow us to create websites, develop applications, edit videos, and solve complicated problems. The internet provides access to enormous amounts of information, but people should learn how to use it wisely. It is important to check information, protect personal data, and remember that real communication and physical activity are also necessary.

        A good daily routine can make life more productive. Planning tasks, taking short breaks, sleeping enough, and spending time outdoors help people stay focused. Small improvements made every day can eventually lead to impressive results. The most important thing is consistency and the willingness to continue even when something seems difficult.`,

        `A beautiful morning began in a small town surrounded by green hills and wide fields. The sun slowly appeared above the horizon, filling the streets with warm golden light. Birds were singing in the trees, and people were preparing for another busy day. Some were going to work, others were taking their children to school, and a few were enjoying a peaceful walk through the park.

        Near the center of the town, there was a small library where students often gathered after classes. They read books, prepared for examinations, discussed interesting ideas, and helped each other with difficult assignments. The library was more than just a place filled with books. It was a place where people could discover new interests and develop their abilities.

        One student decided to learn programming because he wanted to create useful applications. At first, everything seemed confusing. He made mistakes, forgot commands, and sometimes spent hours trying to understand a single problem. However, he continued practising every day. Gradually, he became more confident and started creating his own projects. His experience showed that patience and regular practice are essential for learning anything new.`,

        `Learning a new skill requires time, patience, and regular practice. Some people expect to become experts after only a few days, but real progress usually happens gradually. At the beginning, even simple tasks may seem difficult. However, every mistake provides useful information that can help improve future results.

        Reading books, watching educational videos, and practising independently are effective ways to develop new abilities. It is also useful to communicate with other people who have similar interests. They can share their experience, explain complicated ideas, and provide advice when something does not work as expected.

        The most successful learners are not necessarily the people who understand everything immediately. They are often the people who remain curious, ask questions, and refuse to give up. By practising consistently and setting realistic goals, anyone can make meaningful progress and achieve results that once seemed impossible.`
    ]
};

let text = "";
let started = false;
let finished = false;
let remaining = 60;
let timer = null;
let history = JSON.parse(localStorage.getItem("typingRecords") || "[]");

const input = document.getElementById("input");

function restart() {
    clearInterval(timer);

    started = false;
    finished = false;
    remaining = Number(document.getElementById("duration").value);

    const lang = document.getElementById("language").value;
    const list = texts[lang];

    text = list[Math.floor(Math.random() * list.length)];

    input.value = "";
    input.disabled = false;

    document.getElementById("time").textContent = remaining;
    document.getElementById("wpm").textContent = 0;
    document.getElementById("accuracy").textContent = 100;
    document.getElementById("errors").textContent = 0;

    renderText();
    input.focus();
}

function renderText() {
    const typed = input.value;
    const display = document.getElementById("textDisplay");

    display.innerHTML = "";

    [...text].forEach((char, i) => {
        const span = document.createElement("span");
        span.textContent = char;

        if (i < typed.length) {
            span.className = typed[i] === char ? "correct" : "wrong";
        } else if (i === typed.length) {
            span.className = "current";
        }

        display.appendChild(span);
    });
}

function startTimer() {
    if (started || finished) return;

    started = true;

    timer = setInterval(() => {
        remaining--;

        document.getElementById("time").textContent = remaining;

        updateStats();

        if (remaining <= 0) {
            finishTest();
        }
    }, 1000);
}

function updateStats() {
    const typed = input.value;

    let correct = 0;
    let errors = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === text[i]) {
            correct++;
        } else {
            errors++;
        }
    }

    const elapsed = Math.max(1, Number(document.getElementById("duration").value) - remaining);

    const wpm = Math.round((correct / 5) / (elapsed / 60));
    const accuracy = typed.length
        ? Math.round(correct / typed.length * 100)
        : 100;

    document.getElementById("wpm").textContent = started ? wpm : 0;
    document.getElementById("accuracy").textContent = accuracy;
    document.getElementById("errors").textContent = errors;

    renderText();
}

function finishTest() {
    if (finished) return;

    finished = true;
    clearInterval(timer);
    input.disabled = true;

    updateStats();

    const result = {
        wpm: Number(document.getElementById("wpm").textContent),
        accuracy: Number(document.getElementById("accuracy").textContent),
        date: new Date().toLocaleString()
    };

    if (input.value.length > 0) {
        history.unshift(result);
        history = history.slice(0, 20);

        localStorage.setItem(
            "typingRecords",
            JSON.stringify(history)
        );
    }

    renderRecords();
    alert(`Тест завершён!\nСкорость: ${result.wpm} WPM\nТочность: ${result.accuracy}%`);
}

function renderRecords() {
    const container = document.getElementById("records");

    container.innerHTML = "";

    history.forEach((record, index) => {
        const div = document.createElement("div");

        div.textContent =
            `#${index + 1} — ${record.wpm} WPM — ${record.accuracy}% — ${record.date}`;

        container.appendChild(div);
    });

    drawChart();
}

function drawChart() {
    const canvas = document.getElementById("chart");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const records = history.slice(0, 10).reverse();

    if (!records.length) return;

    const max = Math.max(20, ...records.map(r => r.wpm)) * 1.2;

    ctx.strokeStyle = "#5ce1d2";
    ctx.lineWidth = 3;
    ctx.beginPath();

    records.forEach((r, i) => {
        const x = 20 + i * (560 / Math.max(1, records.length - 1));
        const y = 150 - (r.wpm / max) * 120;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);

        ctx.fillStyle = "#5ce1d2";
        ctx.fillRect(x - 3, y - 3, 6, 6);
    });

    ctx.stroke();
}

input.addEventListener("input", () => {
    if (finished) return;

    if (!started && input.value.length > 0) {
        startTimer();
    }

    updateStats();

    if (input.value.length >= text.length) {
        finishTest();
    }
});

document.getElementById("duration").addEventListener("change", restart);
document.getElementById("language").addEventListener("change", restart);

renderRecords();
restart();