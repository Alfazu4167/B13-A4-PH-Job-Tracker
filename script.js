let currentTab = 'all'

const tabActive = ['bg-[#3b82f6]', 'text-white']
const tabInactive = ['bg-white', 'text-[#64748B]']
const allCardsSection = document.getElementById('cards')
const interviewSection = document.getElementById('interview-section')
const rejectedSection = document.getElementById('rejected-section')
const noJobsSection = document.getElementById('no-jobs')
const availableJobs = document.getElementById('available-job')

// console.log(allCards,interviewSection,rejectedSection);


function toggleStyle(tab) {
    const tabs = ["all", "interview", "rejected"]
    currentTab = tab;
    for (const t of tabs) {

        const tabName = document.getElementById('tab-' + t)
        if (t === tab) {
            tabName.classList.remove(...tabInactive)
            tabName.classList.add(...tabActive)
        } else {
            tabName.classList.remove(...tabActive)
            tabName.classList.add(...tabInactive)

        }

    }


    const cards = [allCardsSection, interviewSection, rejectedSection]


    for (const card of cards) {
        card.classList.add('hidden')

    }

    noJobsSection.classList.add('hidden')
    if (tab === 'all') {
        allCardsSection.classList.remove('hidden')


        if (allCardsSection.children.length < 1) {
            noJobsSection.classList.remove('hidden')
        } else {
            noJobsSection.classList.add('hidden')
        }
    }
    if (tab === 'interview') {
        interviewSection.classList.remove('hidden')
        if (interviewSection.children.length < 1) {
            noJobsSection.classList.remove('hidden')
        } else {
            noJobsSection.classList.add('hidden')
        }
    }
    if (tab === 'rejected') {
        rejectedSection.classList.remove('hidden')

        if (rejectedSection.children.length < 1) {
            noJobsSection.classList.remove('hidden')
        } else {
            noJobsSection.classList.add('hidden')
        }

    }
    calculateCount();
}

// count
const totalCount = document.getElementById('totalCount')
const interviewCount = document.getElementById('InterviewCount')
const rejectedCount = document.getElementById('rejectedCount')
totalCount.innerText = allCardsSection.children.length;

document.getElementById('all-card-container')
    .addEventListener('click', function (event) {

        const card = event.target.closest('.card-container')
        const jobStatus = card.querySelector('.job-status')
        const cardParent = card.parentNode;

        if (event.target.classList.contains('interview-btn')) {
            jobStatus.innerText = 'Interviewed'
            jobStatus.classList.remove('bg-red-500', 'text-white')
            jobStatus.classList.add('bg-green-500', 'text-white')
            interviewSection.appendChild(card)
            calculateCount();

        }
        if (event.target.classList.contains('rejected-btn')) {
            jobStatus.innerText = 'Rejected'
            jobStatus.classList.remove('bg-green-500', 'text-white')
            jobStatus.classList.add('bg-red-500', 'text-white')
            rejectedSection.appendChild(card);
            calculateCount();

        }
        if (event.target.classList.contains('delete-btn')) {

            cardParent.removeChild(card)
            calculateCount();
        }

    })
console.log(currentTab);


function calculateCount() {


    const counts = {
        all: allCardsSection.children.length,
        interview: interviewSection.children.length,
        rejected: rejectedSection.children.length

    }
    totalCount.innerText = counts.all;
    interviewCount.innerText = counts.interview;
    rejectedCount.innerText = counts.rejected;

    availableJobs.innerText = counts[currentTab];
    if (counts[currentTab] < 1) {
        noJobsSection.classList.remove('hidden')
    } else {
        noJobsSection.classList.add('hidden')
    }
}

calculateCount();
