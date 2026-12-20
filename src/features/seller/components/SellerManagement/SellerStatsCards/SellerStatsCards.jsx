import { IconInfoCircle } from '@tabler/icons-react';
import './SellerStatsCards.css'

function MiniTrendChart({ data, trend }){
    return(
        <svg
            className={`seller-stats-card-chart is-${trend}`}
            viewBox="0 0 160 70"
            aria-hidden="true"
        >
            {data.map((height, index) => {
                const x = index * 24;
                const trackHeight = Math.min(70, height + 8);

                return(
                    <g key={index}>
                        <rect
                            className="seller-stats-card-chart-track"
                            x={x}
                            y={70 - trackHeight}
                            width="16"
                            height={trackHeight}
                            rx="5.5"
                        />
                        <rect
                            className="seller-stats-card-chart-bar"
                            x={x}
                            y={70 - height}
                            width="16"
                            height={height}
                            rx="5.5"
                        />
                    </g>
                );
            })}
        </svg>
    );
}

export default function SellerStatsCards({cardTitle , cardPercentage ,  cardCount ,cardMetric:Icon, cardChartData, cardTrend}){
    return(
        <div className="stat-card">
            <div className="seller-stats-card-title-info-icon-container">
                <h4 className="card-title-text">{cardTitle}</h4>
                <IconInfoCircle stroke={2} size={22} className='svg-icon-seller-stats' />
            </div>
            <div className="seller-stats-card-body">
                <div className="seller-stats-card-content">
                    <p className='card-count-text'>{cardCount}</p>
                    <div className={`stat-meter-footer is-${cardTrend}`}>
                        <Icon stroke={2} size={18} className={`stats-svg-icon-seller-stats is-${cardTrend}`} />
                        <span className='stats-text-seller'>{cardPercentage} vs previous week</span>
                    </div>
                </div>
                <div className="seller-stats-card-chart-block">
                    <MiniTrendChart data={cardChartData} trend={cardTrend} />
                </div>
            </div>
        </div>
    )
}