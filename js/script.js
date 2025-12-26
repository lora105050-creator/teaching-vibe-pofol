//00.a속성제거(a를 클릭했을 때 위로 튕기는 현상 제거)
$(document).on('click', 'a[href="#"]', function(e) {e.preventDefault();})

//01.스플리팅호출
$(function(){
    Splitting();
});

//03.scrolla.js
$(function(){
   $('.animate').scrolla({
      moblie:true,
      once: false
   });
});


$(function(){
    $('.svgAni').find('#svgAni01').eech(function(i,path){
        var length=pathgetTotalLength();
        //alert(length)
    })
})

//each()메서드는 objet와 배열 모두 사용할 수 있는 반복함수인데, length 속성을 갖는 배열과 유사배열객체들의 indew를 기준으로 첫번째 매개변수로 배열이나 객체를 받고, 두번째 매개변수로 골백함수 값을 인자로 받음



$(function(){
    gsap .timeline({
        scrollTrigger:{
            trigger:'.con01',
            start:'0% 80%',
            end:'100% 100%',
            scrub:1,
            markers:true
        }
    })

.to('.wrap',{backgroundColor:'#fff',color'#000',case:'none',duration:5},0)    
.to('.svgAni path',{stroke:'#000',ease:'none',duration:5},0)
.to('scroll',{opacity:0,ease:'none',duration:5},0)
.fromTo('.videoWrap video',{'clip-path':'inset(60% round 30%)'},{'clip-path':'inset(0% round 0%)',ease:'none',duration:10},0)                     

// 60% 잘라낸영역 30% 모서리 둥글기



//.con02 gsap animation
// title 애니메이션

gsap .timeline({
    scrollTrigger:{
        trigger:'con02',
        start:'0% 100%',
        end:'0% 20%',
        scrub:1,
        markers:true
    }
})
.fromTo('con02 .title .a',{x:'-100%'},{x:'0%',ease:'none',duration:5},0)
.fromTo('con02 .title .b',{x:'100%'},{x:'0%',ease:'none',duration:5},0)


//workList 영역대상 animation
gsap .timeline({
    scrollTrigger:{
        trigger:'workList',
        start:'0% 100%',
        end:'0% 100%',
        scrub:1,
        markers:true
    }
})
.to('.wrap',{backgroundColor:'#000',color:'#fff',ease:'none',duration:5},0)

//title .a, title .b 고정
.to('.con2 .title',{position:'fixed',ease:'none',left:0,top:0,width:'100%',duration:5},0)

//workList에 magin-top을 적용해서 애니메이션을 자연스럽게 유도

.fromTo('workList',{margin:'0 auto'},{magin:'100vh auto 0',position:'relative'zIndex:10,duration:1},0)


//.workList가 끝날 떄, .title글자가 화면 밖으로 사라지도록 하는 애니메이션
gsap.timeline({
    scrollTrigger:{
        trigger:'.workList',
        start:'100% 50%',
        end:'100% 0%'
        scrub:1,
        markers:true
    }
})
.to('.con02 .title .a',{x:'-100%',ease:'none',duration:5},0)
.to('.con02 .title .b',{x:'-100%',ease:'none',duration:5},0)
})




$(function(){
    $('.con03 .list').simplyScroll({
        speed:4,
        pauseOnHover:false,
        pauseOnTouch:false,
    })
})

$(function(){
    $('.menuOpen').on('click',function(){
        $('.gnb').toggleClass('on');
        $(this).toggleClass('on');
        $('body').toggleClass('on');  //스크롤 생성과 스크롤 되는것을 방지하기 위해 작성
    })
});

var prevScrollTop = 0;
document.addEventListener('scroll',function(){
    var nowScrollTop = $(window).scrollTop();

    if(nowScrollTop >prevScrollTop){
        $('header').addClass('active');
    } else{
        $('header').removeClass('active')
    }
})
