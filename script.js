(function(){
  var $=function(id){return document.getElementById(id)};
  var steps={name:$('step-name'),email:$('step-email'),done:$('step-done')};
  var state={name:'',email:''};

  function show(key){
    Object.keys(steps).forEach(function(k){
      var on=k===key; steps[k].hidden=!on; steps[k].classList.toggle('is-active',on);
    });
  }
  function clean(s){return s.replace(/\s+/g,' ').trim()}

  $('form-name').addEventListener('submit',function(e){
    e.preventDefault();
    var v=clean($('name').value);
    if(v.length<2){$('err-name').textContent='Please enter your name.';$('name').focus();return}
    $('err-name').textContent=''; state.name=v;
    $('who').textContent=v; show('email'); $('email').focus();
  });

  $('back').addEventListener('click',function(){show('name');$('name').focus()});

  $('form-email').addEventListener('submit',function(e){
    e.preventDefault();
    var v=$('email').value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){
      $('err-email').textContent='Enter a valid email, like you@example.com.';$('email').focus();return;
    }
    $('err-email').textContent=''; state.email=v;
    var btn=$('join'); btn.disabled=true;
    fetch('/api/join',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(state)})
      .catch(function(){})
      .then(function(){
        btn.disabled=false;
        $('who2').textContent=state.name; $('mail').textContent=state.email;
        show('done'); $('h-done').setAttribute('tabindex','-1'); $('h-done').focus();
      });
  });
})();
