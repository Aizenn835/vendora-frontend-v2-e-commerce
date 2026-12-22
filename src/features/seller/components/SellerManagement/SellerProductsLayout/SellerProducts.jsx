import SellerProductsHeader from '../SellerProductsHeader/SellerProductsHeader'
import { IconTrendingUp , IconTrendingDown} from '@tabler/icons-react';
import SellerStatsCards from '../SellerStatsCards/SellerStatsCards'
import SellerProductTable from '../SellerProductTableHeader/SellerProductTable';
import './SellerProducts.css'


const card = [
    {
        cardTitle: "Total Products",
        cardPercentage: "2.4%",
        cardCount: 248,
        cardMetric: IconTrendingUp,
        cardTrend: "positive",
        cardChartData: [28, 38, 34, 48, 44, 58, 70],
    },
    {
        cardTitle: "Active Products",
        cardPercentage: "3.2%",
        cardCount: 210,
        cardMetric: IconTrendingUp,
        cardTrend: "positive",
        cardChartData: [32, 42, 37, 51, 47, 61, 70],
    },
    {
        cardTitle: "Out of Stock",
        cardPercentage: "1.8%",
        cardCount: 18,
        cardMetric: IconTrendingDown,
        cardTrend: "negative",
        cardChartData: [70, 62, 66, 54, 49, 42, 34],
    },
    {
        cardTitle: "Low Stock",
        cardPercentage: "4.2%",
        cardCount: 12,
        cardMetric: IconTrendingUp,
        cardTrend: "positive",
        cardChartData: [26, 39, 34, 48, 44, 59, 70],
    },
];

export default function SellerProducts(){
    return(
        <div className="seller-products-container">
            <SellerProductsHeader />
            <div className="seller-stats-container">
                {card.map((stats) => (
                     <SellerStatsCards key={stats.cardTitle}
                                       cardTitle={stats.cardTitle} 
                                       cardPercentage={stats.cardPercentage}
                                       cardCount={stats.cardCount} 
                                       cardMetric={stats.cardMetric} 
                                       cardTrend={stats.cardTrend}
                                       cardChartData={stats.cardChartData}
                                    />
                ))}
            </div>
            <SellerProductTable />
        </div>
    )
}