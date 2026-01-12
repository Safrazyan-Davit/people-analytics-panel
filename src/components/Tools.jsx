import React, { useContext } from 'react';
import { Context } from "../Context";

function Tools() {
    const {
        search,
        setSearch,
        month,
        setMonth,
        sort,
        setSort,
        onlyDead,
        setOnlyDead
    } = useContext(Context);

    return (
        <div className="col-12 col-lg-4">
            <div className="glass p-3 sticky-tools">
                <h2 className="h5 section-title mb-3">Գործիքներ</h2>

                <div className="mb-3">
                    <label className="form-label small-muted">Որոնում անունով</label>
                    <input
                        className="form-control"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="օր․ Jack, Liam..."
                    />
                </div>

                <div className="row g-2 mb-3">
                    <div className="col-6">
                        <label className="form-label small-muted">Ամիս</label>
                        <select
                            className="form-select"
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                        >
                            <option value="">Բոլորը</option>
                            <option value="1">Հունվար</option>
                            <option value="2">Փետրվար</option>
                            <option value="3">Մարտ</option>
                            <option value="4">Ապրիլ</option>
                            <option value="5">Մայիս</option>
                            <option value="6">Հունիս</option>
                            <option value="7">Հուլիս</option>
                            <option value="8">Օգոստոս</option>
                            <option value="9">Սեպտեմբեր</option>
                            <option value="10">Հոկտեմբեր</option>
                            <option value="11">Նոյեմբեր</option>
                            <option value="12">Դեկտեմբեր</option>
                        </select>
                    </div>

                    <div className="col-6">
                        <label className="form-label small-muted">Սորտավորում</label>
                        <select
                            className="form-select"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="age_desc">Տարիքով ↓</option>
                            <option value="age_asc">Տարիքով ↑</option>
                            <option value="name_asc">Անուն A-Z</option>
                        </select>
                    </div>
                </div>

                <div className="form-check form-switch">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        checked={onlyDead}
                        onChange={(e) => setOnlyDead(e.target.checked)}
                    />
                    <label className="form-check-label">
                        Միայն մահացածներ
                    </label>
                </div>
            </div>
        </div>
    );
}

export default Tools;
