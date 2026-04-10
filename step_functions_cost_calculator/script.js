function calc(){
let transitions=parseFloat(document.getElementById('a').value)||0;
let steps=parseFloat(document.getElementById('b').value)||0;
let execs=parseFloat(document.getElementById('c').value)||0;

// simplified model
let cost = transitions * 0.025;
let workflowComplexity = steps * execs;

let level = cost < 20 ? "Low workflow cost ✅" :
            cost < 100 ? "Moderate cost ⚖️" :
            "High workflow cost ⚠️";

let insights = "";
if(steps > 20) insights += "Complex workflows. Simplify steps.<br>";
if(execs > 1000) insights += "High executions. Optimize triggers.<br>";
if(transitions > 100) insights += "High transitions. Reduce state changes.<br>";

document.getElementById('result').innerHTML =
"Total Cost: $" + cost.toFixed(2) + "<br><br>" +
"Workflow Complexity Score: " + workflowComplexity.toFixed(0) + "<br><br>" +
level + "<br><br>" + insights;
}
