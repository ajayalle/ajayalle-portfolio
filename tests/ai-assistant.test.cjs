// Run with: node --test tests/ai-assistant.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const html=readFileSync(require('node:path').join(__dirname,'../portfolio.js'),'utf8');

function setup(fetchImpl, project=null){
  const messages={children:[],scrollTop:0,scrollHeight:0,appendChild(node){this.children.push(node);}};
  function element(){
    return {children:[],textContent:'',append(...nodes){this.children.push(...nodes);},remove(){const i=messages.children.indexOf(this);if(i>=0)messages.children.splice(i,1);},set innerHTML(_){throw Error('Unsafe HTML rendering');}};
  }
  const context=vm.createContext({document:{createElement:element},aiMessages:messages,aiInput:{value:''},AI_ENDPOINT:'/api/ai',recruiterMode:{checked:false},activeAIProject:project,localAI:(q,p)=>'Local '+q+(p?' '+p:''),fetch:fetchImpl,AbortController,setTimeout,clearTimeout});
  const render=html.slice(html.indexOf('  function addAiMessage('),html.indexOf('  function openAI('));
  const send=html.slice(html.indexOf('  async function sendAI('),html.indexOf('  aiLauncher?.addEventListener'));
  vm.runInContext(render+'\n'+send,context);
  const messageTexts=()=>messages.children.map(n=>n.children[1].textContent);
  const ask=q=>{context.aiInput.value=q;return context.sendAI();};
  return {context,ask,messageTexts};
}

test('user and API replies are rendered literally',async()=>{
  const t=setup(async()=>({ok:true,json:async()=>({reply:'<b>reply</b>'})}));
  await t.ask('<b>question</b>');
  assert.deepEqual(t.messageTexts(),['<b>question</b>','<b>reply</b>']);
});
test('HTTP error and malformed reply fall back and clear the indicator',async()=>{
  for(const response of [{ok:false},{ok:true,json:async()=>({reply:42})}]){
    const t=setup(async()=>response);
    await t.ask('skills');
    assert.equal(t.messageTexts().at(-1),'Local skills');
    assert.ok(!t.messageTexts().includes('Thinking…'));
  }
});
test('overlapping replies remove only their own loading indicators',async()=>{
  const pending=[];
  const t=setup(()=>new Promise(resolve=>pending.push(resolve)));
  const first=t.ask('first'),second=t.ask('second');
  pending[1]({ok:true,json:async()=>({reply:'second answer'})});
  await second;
  assert.equal(t.messageTexts().filter(x=>x==='Thinking…').length,1);
  pending[0]({ok:true,json:async()=>({reply:'first answer'})});
  await first;
  assert.deepEqual(t.messageTexts(),['first','second','second answer','first answer']);
});
test('project mode stays local',async()=>{
  let calls=0;
  const t=setup(async()=>{calls++;},'gesture');
  await t.ask('explain');
  assert.equal(calls,0);
  assert.equal(t.messageTexts().at(-1),'Local explain gesture');
});
