console.log('Working')

const callHistoryData = [];

// Reuseable code

// HEART COUNT INCREASE IN THE NAVBAR
function heartIncrease (id){
    document.getElementById(id).addEventListener('click', function(){
    const heartCount = document.getElementById('heart-count')
    const heartCountValue = heartCount.innerText
    let heartCountValueNumber = parseInt(heartCountValue)

    heartCountValueNumber+=1;
    heartCount.innerText = heartCountValueNumber;
})
}

// Calling Functions 

// Card 1
heartIncrease('heart-btn-1')
// Card 2
heartIncrease('heart-btn-2')
// Card 3
heartIncrease('heart-btn-3')
// Card 4
heartIncrease('heart-btn-4')
// Card 5
heartIncrease('heart-btn-5')
// Card 6
heartIncrease('heart-btn-6')
// Card 7
heartIncrease('heart-btn-7')
// Card 8
heartIncrease('heart-btn-8')
// Card 9
heartIncrease('heart-btn-9')

// --------------------------XXXXXXXXXXXXXXXXXXXXXXXXXXX-------------------------------XXXXXXXXXXXXXXX

// Reuseable Code
// Copy Count Increase and Alert

function copyCount(id1, id2){
    document.getElementById(id1).addEventListener('click', function(){
        const copyCount = document.getElementById('copy-count')
        const copyCountValue = copyCount.innerText
        let copyCountNumber = parseInt(copyCountValue)
        const serviceNumber = document.getElementById(id2).innerText

        navigator.clipboard.writeText(serviceNumber).then(() => {
        // Alert on click
        window.alert(serviceNumber + " "+'copied')

        copyCountNumber+=1

        copyCount.innerText = copyCountNumber
        return copyCount
        }).catch(err => {
            console.error("Failed to copy: ", err);
        });
    })
}

copyCount('copy-button-1', 'service-1-num')
copyCount('copy-button-2', 'service-2-num')
copyCount('copy-button-3', 'service-3-num')
copyCount('copy-button-4', 'service-4-num')
copyCount('copy-button-5', 'service-5-num')
copyCount('copy-button-6', 'service-6-num')
copyCount('copy-button-7', 'service-7-num')
copyCount('copy-button-8', 'service-8-num')
copyCount('copy-button-9', 'service-9-num')

// --------------------------XXXXXXXXXXXXXXXXXXXXXXXXXXX-------------------------------XXXXXXXXXXXXXXX

// Reuseable Code
// CALL BUTTONS FUNCTIONALITIES

function callButtons(id1, id2, id3){
    document.getElementById(id1).addEventListener('click', function(){
    const serviceName = document.getElementById(id2).innerText
    const serviceNumber = document.getElementById(id3).innerText

    
    // Coins Update
    const totalCoins = document.getElementById('total-coins')
    const totalCoinsValue = totalCoins.innerText
    let totalCoinsNumber = parseInt(totalCoinsValue)

    if (totalCoinsNumber<20){
        window.alert('❌'+' '+"You don't have enough coins to call."+' '+"At least 20 coins are necessary to call")
        return 
    }

    totalCoinsNumber-=20;
    
    totalCoins.innerText = totalCoinsNumber;

    // Alert: Calling

    window.alert('📞'+' ' +'Calling'+' '+ serviceName+' '+ serviceNumber + '....')



    // Call History Update
    const data ={
        name: serviceName,
        number: serviceNumber,
        date: new Date().toLocaleTimeString()
    }

    callHistoryData.unshift(data);

    const callHistoryContainer = document.getElementById("call-history-container")
    const newDiv = document.createElement('div')
    newDiv.innerHTML = `
                <div class="flex justify-between items-center bg-[#FAFAFA] px-5 py-2 rounded-xl gap-2 mb-5">
                    <div class="w-[70%]">
                        <h3 class="text-[rgba(17,17,17,1)] text-base font-bold">${data.name}</h3>
                        <h2 class="text-sm">${data.number}</h2>
                    </div>
                    <p class="text-base font-semibold">${data.date}</p>
                </div>
    `
    callHistoryContainer.appendChild(newDiv)
})

}

// Calling Functions
callButtons('call-button-1', 'service-1', 'service-1-num') 
callButtons('call-button-2', 'service-2', 'service-2-num') 
callButtons('call-button-3', 'service-3', 'service-3-num') 
callButtons('call-button-4', 'service-4', 'service-4-num') 
callButtons('call-button-5', 'service-5', 'service-5-num') 
callButtons('call-button-6', 'service-6', 'service-6-num') 
callButtons('call-button-7', 'service-7', 'service-7-num') 
callButtons('call-button-8', 'service-8', 'service-8-num') 
callButtons('call-button-9', 'service-9', 'service-9-num') 




// ------------------------------------CARD 1----------------------------------

// Clear button functionalities

document.getElementById('clear-button').addEventListener('click', function(){
    const clearCallHistory = document.getElementById('call-history-container')

    clearCallHistory.innerHTML = '';
})

