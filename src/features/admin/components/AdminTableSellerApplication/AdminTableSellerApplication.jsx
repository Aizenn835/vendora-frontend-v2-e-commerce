import { tableData , filterCounter} from '../../../../api/admin'
import { enumChecker , formatInitial } from '../../../../utils/helper'
import SellerBadge from '../../../../components/SellerBadge/SellerBadge'
import {useState , useEffect } from 'react'
import './AdminTableSellerApplication.css'


const formatDate = (value) => {
    return new Date(value).toLocaleDateString("en-PH" , { year: "numeric" , month: "short" , day: "numeric"});
}

const ROW_ACTIONS = {
    PENDING: [
        { key: "view", label: "View", tone: "main" },
        { key: "approve", label: "Approve", tone: "approve" },
        { key: "reject", label: "Reject", tone: "warn" },
    ],
    APPROVED: [
        { key: "view", label: "View", tone: "plain" },
        { key: "suspend", label: "Suspend", tone: "warn" },
    ],
    SUSPENDED: [
        { key: "view", label: "View", tone: "main" },
        { key: "reinstate", label: "Reinstate", tone: "approve" },
    ],
    BANNED: [
        { key: "view", label: "View", tone: "main" },
        { key: "unban", label: "Unban", tone: "warn" },
    ],
};

const PAGE_SIZE = 8;

export default function AdminTableSellerApplication({onOpen , reloadKey}){


    const [filter , setFilter] = useState("PENDING");
    const [data , setData] = useState(null);
    const [page , setPage] = useState(0);
    const [filterCount , setFilterCount] = useState({});

    // this will be use later on when i setup the loading and error design
    const [isLoading , setIsLoading] = useState(false);
    const [error , setError] = useState(""); 

    const sellerStatus = [
        {status: "PENDING" , count: filterCount.PENDING ?? 0 },
        {status: "APPROVED" , count: filterCount.APPROVED ?? 0 },
        {status: "SUSPENDED" , count: filterCount.SUSPENDED ?? 0 },
        {status: "BANNED" , count: filterCount.BANNED ?? 0 }
    ];

    useEffect(() => {
        let ignore = false;
        setIsLoading(true);
        setError("");

        tableData({filter , page , size: PAGE_SIZE})
            .then((response) => {
                if(!ignore) {
                    setData(response.data);
                }
            })
            .catch((err) => {
                if(!ignore) setError(err.response?.data?.message || "Could not load applications");
            })
            .finally(() => {
                if(!ignore) setIsLoading(false);
            });

            return(() => {
                ignore = true;
            })
    }, [filter , page , reloadKey]);

    useEffect(() => {
        let ignore = false;
        
        filterCounter()
            .then((response) => {
                if(!ignore) setFilterCount(response.data);
            })
            .catch((err) => {
                if(!ignore) setError(err.response?.data?.message || "Could not fetch status count.");
            })
            .finally(() => {
                if(!ignore) setIsLoading(false);
            });

            return(() => {
                ignore = true;
            });
    }, [filter , reloadKey]);

    const rows = data?.content ?? [];
    const totalPage = data?.totalPages ?? 0;
    const totalElements = data?.totalElements ?? 0;
    const from = rows.length ? page * PAGE_SIZE + 1 : 0;
    const to = rows.length ? from + rows.length - 1 : 0;

    const handleFilter = (value) => {
        setFilter(value);
        setPage(0);
    }


    return(
        <section>
            <div className="admin-table-seller-container">
                <nav className="seller-status-filter-admin-container">
                    <ul className="seller-status-admin-inner-container">
                        {sellerStatus.map((seller) => (
                            <li key={seller.status}>
                                <button
                                    type="button"
                                    className={`seller-status-container ${filter === seller.status ? "active-status-admin" : ""}`}
                                    aria-pressed={filter === seller.status}
                                    onClick={() => handleFilter(seller.status)}>
                                    <span className='seller-status-text'>{seller.status.charAt(0) + seller.status.slice(1).toLowerCase()}</span>
                                    <span className='seller-status-count'>{seller.count}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                <table className='applications-table'>
                    <thead>
                        <tr>
                            <th>Shop</th>
                            <th>Category</th>
                            <th>Applied</th>
                            <th>Status</th>
                            <th className="applications-actions-head">Actions</th>
                        </tr>
                    </thead>
                    <tbody>

                        {!isLoading && rows.length === 0 &&
                            <tr>
                                <td colSpan={5} className='application-message'><p className='no-application-text'>No application found.</p></td>
                            </tr>
                        }
                        {!isLoading && rows.map((app) => (
                            <tr key={app.id}>
                                <td>
                                    <div className="shop-cell">
                                        <span className="shop-initials">{formatInitial(app.shopName)}</span>
                                        <div>
                                            <div className="shop-name">{app.shopName}</div>
                                            <div className="shop-email">{app.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>{enumChecker(app.sellerCategory)}</td>
                                <td>{formatDate(app.createdAt)}</td>
                                <td><SellerBadge badge={app.sellerStatus}/></td>
                                <td>
                                    
                                    <div className="actions-admin-table-container">
                                        {(ROW_ACTIONS[app.sellerStatus] ?? []).map((action) => (
                                            <button key={action.key} className={`app-btn app-btn-${action.tone}`} 
                                                    onClick={() => onOpen(app.id , action.key)}> 
                                                    {action.label}
                                            </button>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="applications-footer">
                <span>Showing {from} to {to} of {totalElements}</span>
                <div className="applications-pager">
                    <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
                    <span>Page {totalPage === 0 ? 0 : page + 1 } of {totalPage}</span>
                    <button type="button" disabled={page + 1 >= totalPage} onClick={() => setPage(page + 1)}>Next</button>
                </div>
            </div>
        </section>
    );
}