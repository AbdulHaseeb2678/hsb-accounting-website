const example = (id, title, summary, category, tools, approach, outcome, name, data, art) => {
  const local = new Blob([data])
  return { id, title, summary, category, tools, approach, outcome, art, example: true,
    files: [{ id, name, size: local.size, local }] }
}
export const examples = [
  example('cash-flow', '12-month cash flow forecast', 'A rolling cash forecast that makes seasonal dips and upcoming funding needs easy to spot.', 'Forecasting', 'Excel, Cash planning',
    'Track opening cash, expected collections and planned payments each month. Carry the closing balance forward so a change in collections affects every later month.',
    'The sample business finishes December with $48,200 in cash. March, May, July, September and November are the months to investigate before making a large purchase.',
    'Cash forecast.csv', `Month,Opening cash,Collections,Payments,Closing cash
Jan,18000,12500,10500,20000
Feb,20000,15200,12500,22700
Mar,22700,11100,12400,21400
Apr,21400,20200,12400,29200
May,29200,12000,13100,28100
Jun,28100,18300,13400,33000
Jul,33000,10900,14200,29700
Aug,29700,24700,14900,39500
Sep,39500,13200,16500,36200
Oct,36200,21100,14900,42400
Nov,42400,13200,15000,40600
Dec,40600,22600,15000,48200`, 0),
  example('month-end', 'Month-end reconciliation', 'A closing worksheet that compares statement balances against the ledger and flags differences for review.', 'Bookkeeping', 'Excel, Reconciliation',
    'Place ledger and statement balances side by side. Record each difference and follow up on unresolved amounts before closing the month.',
    'The example isolates a $50 receivables discrepancy. The next step is to match the outstanding payment to an invoice.',
    'Reconciliation.csv', `Account,Ledger,Statement,Difference,Status
Bank account,24500,24500,0,Matched
Card payments,5680,5680,0,Matched
Receivables,12400,12350,50,Review
Payroll,8900,8900,0,Matched`, 1),
  example('expense-mix', 'Operating expense breakdown', 'A compact management report showing the costs behind a monthly operating budget.', 'Dashboards', 'HTML, Management reporting',
    'Group expenses into payroll, software and operations. Compare each group as a share of monthly spend and show the amount beside each percentage.',
    'Payroll represents half of this illustrative budget. A software renewal review would address another 30% of spending.',
    'Operating expenses.html', `<style>body{font:16px system-ui;color:#272554;margin:7%}b{float:right}section{margin:24px 0}div{height:15px;border-radius:8px;background:#efedff;margin-top:9px}i{display:block;height:100%;border-radius:8px;background:#6458ce}</style><small>HSB / ILLUSTRATIVE REPORT</small><h1>Operating expenses</h1><p>Monthly spend · $20,000</p>` +
    ['Payroll','Software','Operations'].map((k,i) => '<section>'+k+'<b>'+['$10,000','$6,000','$4,000'][i]+' · '+[50,30,20][i]+'%</b><div><i style="width:'+ [50,30,20][i] +'%"></i></div></section>').join(''), 2)
]
