import { useId } from 'react'

// A vector preview of the sample reports. Always labeled as an illustration on the site.
export default function Report({ type = 0 }) {
  const fill = useId()
  const points = '38,222 76,210 114,216 152,181 190,186 228,164 266,179 304,135 342,150 380,122 418,130 456,96'
  const titles = ['Cash flow forecast','Monthly close','Operating expenses']
  return <svg className="report-art" viewBox="0 0 496 306" xmlns="http://www.w3.org/2000/svg" aria-label={titles[type] + ' illustration'} role="img">
    <defs><linearGradient id={fill} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#148edd" stopOpacity=".3"/><stop offset="1" stopColor="#148edd" stopOpacity="0"/></linearGradient></defs>
    <rect width="496" height="306" rx="14" fill="white"/>
    <circle cx="30" cy="27" r="5" fill="#207adb"/><text x="44" y="31" fill="#44607d" fontSize="11" fontWeight="700" letterSpacing="2">HSB   /   FINANCE</text>
    <text x="461" y="31" textAnchor="end" fontSize="11" fontWeight="700" fill="#778ba2">SAMPLE DATA</text>
    <path d="M0 50H496" stroke="#e6edf5"/>
    <text x="28" y="82" fontSize="20" fontWeight="800" fill="#132f50">{titles[type]}</text>
    {type === 0 ? <>
      <text x="28" y="120" fill="#112d4d" fontSize="29" fontWeight="800">$48,200</text>
      <text x="156" y="116" fill="#088170" fontSize="12" fontWeight="700">Closing cash</text>
      {[150,182,214,246].map(y => <path key={y} d={'M36 '+y+'H460'} stroke="#dce6f0" strokeDasharray="4 4"/>)}
      <polygon points={points+' 456,246 38,246'} fill={'url(#'+fill+')'}/>
      <polyline points={points} fill="none" stroke="#087fdf" strokeWidth="3.5" strokeLinejoin="round"/>
      <circle cx="456" cy="96" r="8" stroke="#d4eeff" strokeWidth="5" fill="#087fdf"/>
      {['Jan','Mar','May','Jul','Sep','Nov'].map((m,i) => <text key={m} x={32+i*76} y="271" fontSize="12" fill="#617287">{m}</text>)}
    </> : type === 1 ? <>
      <rect x="27" y="103" width="442" height="32" rx="4" fill="#134c50"/>
      {[['Account','Ledger','Statement','Difference'],['Bank account','24,500','24,500','0'],['Card payments','5,680','5,680','0'],['Receivables','12,400','12,350','50'],['Payroll','8,900','8,900','0']].map((row,i) =>
        <g key={i}>{i > 0 && <rect x="27" y={103+i*34} width="442" height="34" fill={i===3?'#fff2d7':i%2?'#eff8f6':'white'}/>}
          {row.map((s,j) => <text key={j} x={[39,222,336,452][j]} y={124+i*34} textAnchor={j?'end':'start'} fontSize="13" fill={i? '#1b4b53':'white'} fontWeight={i?500:700}>{s}</text>)}</g>)}
    </> : <>
      <g transform="translate(129 187) rotate(-90)" fill="none" strokeWidth="25">
        <circle r="69" stroke="#e0ddff"/><circle r="69" stroke="#9798eb" strokeDasharray="344 500"/><circle r="69" stroke="#5547b8" strokeDasharray="215 500"/>
      </g>
      <text x="129" y="194" textAnchor="middle" fontWeight="800" fill="#342c70" fontSize="19">$20,000</text>
      {['Payroll','Software','Operations'].map((s,i) => <g key={s}><circle cx="264" cy={143+42*i} r="6" fill={['#5547b8','#9798eb','#e0ddff'][i]}/><text x="281" y={148+42*i} fontSize="15" fill="#334359">{s}</text><text x="454" y={148+42*i} textAnchor="end" fontSize="15" fontWeight="700" fill="#334359">{[50,30,20][i]}%</text></g>)}
    </>}
  </svg>
}
