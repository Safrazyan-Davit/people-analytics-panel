import React, { useContext } from 'react';
import { Context } from "../Context";

function getAge(birthday, die) {
    const start = new Date(birthday);
    let end = new Date();

    if (die) {
        end = new Date(die);
    }

    return Math.floor((end - start) / (1000 * 60 * 60 * 24 * 365));
}

function Header() {
    const { people } = useContext(Context);

    const total = people.length;

    let dead = 0;
    people.forEach(p => {
        if (p.die) {
            dead++;
        }
    });

    const alive = total - dead;

    let sumYears = 0;
    people.forEach(p => {
        sumYears += getAge(p.birthday, p.die);
    });

    let avgYears = 0;
    if (total > 0) {
        avgYears = Math.floor(sumYears / total);
    }

    const today = new Date().toLocaleDateString();

    return (
        <div className="glass p-4 mb-4">
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
                <div>
                    <div className="brand-badge mb-2">
                        <span className="dot"></span>
                        People Analytics
                    </div>
                    <h1 className="h3 section-title mb-1">
                        Անձանց տվյալների վերլուծության վահանակ
                    </h1>
                    <div className="small-muted">
                        Տվյալների հիման վրա հաշվարկում ենք միջին տարիքը, խմբավորումներ,
                        սորտավորում, ծննդյան օրերի հաշվարկներ և այլն։
                    </div>
                </div>

                <div className="text-md-end">
                    <div className="small-muted">Այսօրվա օր</div>
                    <div className="fw-bold">{today}</div>
                </div>
            </div>

            <div className="row g-3 mt-3">
                <div className="col-12 col-md-3">
                    <div className="soft kpi">
                        <div>
                            <div className="label">Մարդկանց քանակ</div>
                            <div className="value">{total}</div>
                        </div>
                        <span className="dot"></span>
                    </div>
                </div>

                <div className="col-12 col-md-3">
                    <div className="soft kpi">
                        <div>
                            <div className="label">Մահացածների թիվ</div>
                            <div className="value">{dead}</div>
                        </div>
                        <span className="dot red"></span>
                    </div>
                </div>

                <div className="col-12 col-md-3">
                    <div className="soft kpi">
                        <div>
                            <div className="label">Կենդանիքների թիվ</div>
                            <div className="value">{alive}</div>
                        </div>
                        <span className="dot green"></span>
                    </div>
                </div>

                <div className="col-12 col-md-3">
                    <div className="soft kpi">
                        <div>
                            <div className="label">Միջին ապրած տարիներ</div>
                            <div className="value">{avgYears}</div>
                        </div>
                        <span className="dot"></span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
