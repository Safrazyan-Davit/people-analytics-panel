
import { Context } from "../Context";
import {useContext} from "react";

function getAge(birthday, die) {
    const start = new Date(birthday);
    let end = new Date();

    if (die) {
        end = new Date(die);
    }

    return Math.floor((end - start) / (1000 * 60 * 60 * 24 * 365));
}

function daysToNextBirthday(birthday) {
    const today = new Date();
    const birth = new Date(birthday);
    const next = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());

    if (next < today) {
        next.setFullYear(next.getFullYear() + 1);
    }

    return Math.ceil((next - today) / (1000 * 60 * 60 * 24));
}

function daysSinceDeath(die) {
    if (!die) {
        return "-";
    }

    const deathDate = new Date(die);
    const today = new Date();

    return Math.ceil((today - deathDate) / (1000 * 60 * 60 * 24));
}

function Table() {
    const { people, search, month, sort, onlyDead } = useContext(Context);

    let filtered = [...people];

    if (search) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (month) {
        filtered = filtered.filter(p =>
            new Date(p.birthday).getMonth() + 1 === Number(month)
        );
    }

    if (onlyDead) {
        filtered = filtered.filter(p => p.die);
    }

    if (sort === "age_desc") {
        filtered.sort((a, b) => getAge(b.birthday, b.die) - getAge(a.birthday, a.die));
    }

    if (sort === "age_asc") {
        filtered.sort((a, b) => getAge(a.birthday, a.die) - getAge(b.birthday, b.die));
    }

    if (sort === "name_asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return (
        <div className="col-12 col-lg-8">
            <div className="glass p-3">
                <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-2 mb-3">
                    <div>
                        <h2 className="h5 section-title mb-1">Աղյուսակ (մարդիկ)</h2>
                        <div className="small-muted">
                            Տարիք, ապրած տարիներ, ծնունդի մոտիկ օրեր, մահվանից անցած օրեր…
                        </div>
                    </div>
                    <div className="small-muted">
                        Ցուցադրված՝ <span className="fw-bold">{filtered.length}</span>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table align-middle mb-0">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Անուն</th>
                            <th>Ծնունդ</th>
                            <th>Կարգավիճակ</th>
                            <th className="text-end">Ապրած տարիներ</th>
                            <th className="text-end">Մինչև հաջորդ ծնունդ (օր)</th>
                            <th className="text-end">Մահվանից անցած օրեր</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filtered.map(p => {
                            let status = "Կենդանի";
                            if (p.die) {
                                status = "Մահացած";
                            }

                            return (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td>{p.name}</td>
                                    <td>{p.birthday}</td>
                                    <td>{status}</td>
                                    <td className="text-end">{getAge(p.birthday, p.die)}</td>
                                    <td className="text-end">{daysToNextBirthday(p.birthday)}</td>
                                    <td className="text-end">{daysSinceDeath(p.die)}</td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Table;
