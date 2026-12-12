// addEventListener
// classList
// innerHTML
// textContent
// insertAdjacentHTML


// includes وجود رشته تو متن یا ارایهT/F
// terim    پاک کردن اسپیس های اول و اخر
// substring    استخراج متن از متن با دادن ایندکس و پریدن از یک یا چند کاراکتر
// closest  میره تو والد ها میگرده و اولین والدی ک اون کلاس یا ایدی رو ک بهم میدی داشته باشه پیدا میکنه

// tofixed
// toString

let text_counter=document.querySelector('h6');
let textbox = document.querySelector('#textbox');
let boxdiv_border=document.querySelector('#boxdiv2');
let btn=document.querySelector('#btn_limiter button');
let wrappers_body=document.querySelector('#wrappers_body');
let submit_btn=document.querySelector('#submit_btn');
let icons_color = [
    '#5B21B6',
    '#166534',
    '#1E40AF',
    '#991B1B',
    '#9D174D',
    '#115E59'
];
let i=0;
let time='today';
let feddback_name = document.querySelectorAll('.name');
let filter_bar = document.querySelector('#filter');
let loadingEL = document.querySelector('.loading');
let last_feedback='';
let last_feedback_text='';
let last_chooce = '' ;
let chooce_repeat = 0 ;
let compnys = [];
// ____________________________________________________________function________________________________


// control text box and it limit
function count(){
    text_counter.textContent=150-textbox.value.length;
    
    if(+text_counter.textContent<0){
        boxdiv_border.classList.add('boxdiv_error');
    }
    else{boxdiv_border.classList.remove('boxdiv_error');
    }
}


// submit control
function submit(){
    if(textbox.value.match(/#(\w+)/)){
        let companys_name=textbox.value.match(/#(\w+)/)[0];
        let new_textbox_value=textbox.value.replace(companys_name,'');
        companys_name = companys_name.replace(companys_name[0],'');
        let feed = {'upvoteCount' : 0 ,
            'badgeLetter' : companys_name[0] ,
            'company' : companys_name ,
            'text' : new_textbox_value ,
            'daysAgo' : 0
        };
        wrappers_body.insertAdjacentHTML('beforeend',`<div class="feedbacks_div"><div id="first_div"><button class="vote"></button><h6>0</h6></div><h1 class="icon">${companys_name[0]}</h1><div id="secand_div"><h4 class="name">${companys_name.toUpperCase()}</h4><h5 class="feddback">${new_textbox_value}</h5></div><div class="feddback_time_div"><h4 class="feddback_time">${time}</h4><h4 class="time"></h4></div></div>`
        );    
        textbox.value='';
        boxdiv_border.classList.add('boxdiv_border');
        setTimeout(function(){boxdiv_border.classList.remove('boxdiv_border');
        },1000);
        
        let lastFeedback = wrappers_body.lastElementChild;

        change_icon_color(lastFeedback)

        textbox.focus();
        text_counter.textContent=150;
        filter()
        post(feed)
    }
    else{
        boxdiv_border.classList.add('boxdiv_error');
        setTimeout(function(){boxdiv_border.classList.remove('boxdiv_error');
        },1000);
        textbox.focus();
    }
}

// post the info 
function post (feed){
    fetch('https://bytegrad.com/course-assets/js/1/api/feedbacks',{
        method : 'POST',
        body : JSON.stringify(feed),
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    }).then( response => {

        if(!response.ok){
            console.log('sonething went wrong!');
        }
        else{
            console.log('Successfuly submit');
            
        }

     });
}

// change icons color
function change_icon_color (feedback){

    let feedback_Icon = feedback.querySelector('.icon').style.backgroundColor=icons_color[i];
    i++;
    if(i==icons_color.length){
        i=0;
    }

}

// vote system
function vote (e){

    if(e.target.classList.contains('vote')){

        let voteNumber = e.target.nextElementSibling;

        e.target.classList.toggle('vote_true');

        if(e.target.classList.contains('vote_true')){
            voteNumber.textContent = +voteNumber.textContent + 1;
        }
        else{
            voteNumber.textContent = +voteNumber.textContent - 1;
        }
    }
}

// check is vote?
function check_vote (e){

    if(e.target.closest('.vote')){    
    }

    else if(e.target.closest('.feedbacks_div')){

        let parent=e.target.closest('.feedbacks_div');

        if( !(last_feedback== '') && !(parent==last_feedback)){

        last_feedback.classList.remove('div_full_width');

        last_feedback_text.classList.remove('text_full_width');

        }        

        parent.classList.toggle('div_full_width');
        
        parent.querySelector('#secand_div').querySelector('.feddback').classList.toggle('text_full_width');

        last_feedback=parent;
        last_feedback_text=parent.querySelector('#secand_div').querySelector('.feddback');
    }
}

// Add unique company names to the filter bar to prevent duplicates
function filter(){
    
    let feddback_name = document.querySelectorAll('.name');
    
    feddback_name.forEach( filter_company_name => {

        if(!compnys.includes(filter_company_name.textContent.toLowerCase())){

            compnys.push(filter_company_name.textContent.toLowerCase());

            filter_bar.insertAdjacentHTML('beforeend',`<li class="company_name glass">${filter_company_name.textContent}</li>`)
        }

    } )
};

// if click the some company show it if click agane show all feedbacks
function check_filter(res){

    let feedbacks_div = document.querySelectorAll('.feedbacks_div');
        
    if(res.target.closest('.company_name')){

        if(!(last_chooce == res.target)){

            feedbacks_div.forEach( feedback => {

                feedback.classList.remove('feedback_hide');
                                
            } )

            hide(res,feedbacks_div)
        }
        else{

            chooce_repeat += 1;

            if(!(chooce_repeat % 2 == 0)){

                feedbacks_div.forEach( feedback => {

                    feedback.classList.remove('feedback_hide');
                                    
                } )

            }
            else{

                feedbacks_div.forEach( feedback => {
                                
                    chooseFliter = feedback.querySelector('#secand_div').querySelector('.name').textContent;

                    if( !(chooseFliter == res.target.textContent) ){
                        feedback.classList.toggle('feedback_hide');
                    }             
                } )
            }
            last_chooce = '';      
            }
        }
    last_chooce = res.target;
}

// give this some feedbacks and it will hide them
function hide(resoult,fdback_div){

    fdback_div.forEach( feedback => {
                                
        chooseFliter = feedback.querySelector('#secand_div').querySelector('.name').textContent;
        

        if( !(chooseFliter == resoult.target.textContent) ){
            feedback.classList.toggle('feedback_hide');
        }                             
    })
}

// change 0 day ago to today when api come
function today(fdback) {
    if(fdback.daysAgo == 0){fdback.daysAgo = 'today'}
}

// delete 'd' if text is 'today'
function delete_d(fdback) {
    if(fdback.querySelector('.feddback_time').textContent == 'today'){
        fdback.querySelector('.time').textContent = '';
    }
}
// ______________________________________________________end___function_______________________________________

// _________________________________________________________load_API______________________________________

fetch('https://bytegrad.com/course-assets/js/1/api/feedbacks')
.then( res => { return res.json()} )
.then( data => { data.feedbacks.forEach( load_feedback => {today(load_feedback),wrappers_body.insertAdjacentHTML('beforeend',`<div class="feedbacks_div"><div id="first_div"><button class="vote"></button><h6>${load_feedback.upvoteCount}</h6></div><h1 class="icon">${load_feedback.badgeLetter}</h1><div id="secand_div"><h4 class="name">${load_feedback.company.toUpperCase()}</h4><h5 class="feddback">${load_feedback.text}</h5></div><div class="feddback_time_div"><h4 class="feddback_time">${load_feedback.daysAgo}</h4><h4 class="time">d</h4></div></div>`)})
                

    let feedbacks_div = document.querySelectorAll('.feedbacks_div');
    
    feedbacks_div.forEach( feedback => {

        change_icon_color(feedback);

        delete_d(feedback);

    });

    loadingEL.classList.toggle('feedback_hide');

    filter()

}).catch( error => { wrappers_body.textContent = `ERROR feild to download ${error}`} )

// ______________________________________________________end___load_API______________________________________

// _________________________________________________________event______________________________________

textbox.addEventListener('input',count);

btn.addEventListener('click',submit);

document.addEventListener('click',vote);

document.addEventListener('click',check_vote);

document.addEventListener('click' ,check_filter);
// ______________________________________________________end___event______________________________________

