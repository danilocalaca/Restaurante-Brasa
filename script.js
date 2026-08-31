    (function(){
    var nav = document.getElementById('siteNav');
    var onScroll = function(){
        if(window.scrollY > 40){ nav.classList.add('scrolled'); }
        else{ nav.classList.remove('scrolled'); }
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();

    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');
    toggle.addEventListener('click', function(){
        toggle.classList.toggle('open');
        links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){
        toggle.classList.remove('open');
        links.classList.remove('open');
        });
    });

    var tabs = document.querySelectorAll('.menu-tab');
    var panels = document.querySelectorAll('.menu-panel');
    tabs.forEach(function(tab){
        tab.addEventListener('click', function(){
        tabs.forEach(function(t){ t.classList.remove('active'); });
        panels.forEach(function(p){ p.classList.remove('active'); });
        tab.classList.add('active');
        document.querySelector('.menu-panel[data-panel="'+tab.dataset.tab+'"]').classList.add('active');
        });
    });

    if('IntersectionObserver' in window){
        var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
            if(entry.isIntersecting){
            entry.target.classList.add('in');
            io.unobserve(entry.target);
            }
        });
        }, {threshold:.15});
        document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
    } else {
        document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
    }
    })();