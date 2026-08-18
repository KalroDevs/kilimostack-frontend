import React, { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { useToast } from '../Toast/ToastProvider';

const cropBlank = { 
    name: '', 
    variety: '', 
    area_acres: '', 
    planting_date: '' 
};

const livestockBlank = { 
    animal_type: '', 
    breed: '', 
    quantity: '', 
    date_acquired: '', 
    health_status: 'Healthy', 
    last_vaccination: '' 
};

export default function FarmRecords({ kind }) {
    const livestock = kind === 'livestock';
    const endpoint = livestock ? '/livestock/' : '/crops/';
    const blank = livestock ? livestockBlank : cropBlank;
    const label = livestock ? 'Livestock' : 'Crop';
    const { notify } = useToast();
    
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(blank);
    const [editing, setEditing] = useState(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const load = async () => {
        setLoading(true);
        try {
            const data = await api(endpoint);
            setItems(data.results ?? data);
        }
        catch (error) { 
            notify(error.message, 'error'); 
        }
        finally { 
            setLoading(false); 
        }
    };

    useEffect(() => { 
        load(); 
    }, [kind]);

    const change = (e) => setForm((current) => ({ 
        ...current, 
        [e.target.name]: e.target.value 
    }));

    const isDuplicateLivestock = (candidate) => {
        if (!livestock) return false;
        const animalType = String(candidate.animal_type ?? '').trim().toLowerCase();
        const breed = String(candidate.breed ?? '').trim().toLowerCase();
        const dateAcquired = candidate.date_acquired;

        if (!animalType || !dateAcquired) return false;
        return items.some((item) => {
            if (editing && Number(item.id) === Number(editing)) return false;
            return (
                String(item.animal_type ?? '').trim().toLowerCase() === animalType &&
                String(item.breed ?? '').trim().toLowerCase() === breed &&
                String(item.date_acquired ?? '') === String(dateAcquired)
            );
        });
    };

    const isDuplicateCrop = (candidate) => {
        if (livestock) return false;

        const cropName = String(candidate.name ?? '').trim().toLowerCase();
        const variety = String(candidate.variety ?? '').trim().toLowerCase();
        const plantingDate = candidate.planting_date;

        if (!cropName || !plantingDate) return false;
        return items.some((item) => {
            if (editing && Number(item.id) === Number(editing)) return false;
            return (
                String(item.name ?? '').trim().toLowerCase() === cropName &&
                String(item.variety ?? '').trim().toLowerCase() === variety &&
                String(item.planting_date ?? '') === String(plantingDate)
            );
        });
    };

    const submit = async (e) => {
        e.preventDefault(); 
        const required = livestock ?
            ['animal_type', 'quantity', 'date_acquired'] : 
            ['name', 'area_acres', 'planting_date'];
        
        if (required.some((field) => !form[field]))
            return notify(`Please complete the required ${label.toLowerCase()} fields.`, 'error');
        
        if (livestock && isDuplicateLivestock(form)) {
            notify('This livestock record already exists.', 'error');
            return;
        } 
        if (!livestock && isDuplicateCrop(form)) {
            notify('This crop record already exists.', 'error');
            return;
        } 
        
        setSaving(true);
        try {
            await api(
                editing ? `${endpoint}${editing}/` : endpoint,
                { 
                    method: editing ? 'PUT' : 'POST', 
                    body: JSON.stringify({ 
                        ...form, 
                        ...(livestock && { last_vaccination: form.last_vaccination || null }) 
                    }) 
                }
            );
            notify(`${label} ${editing ? 'updated' : 'saved'} successfully.`); 
            setOpen(false); 
            setEditing(null); 
            setForm(blank); 
            load();
        } 
        catch (error) { 
            notify(error.message, 'error'); 
        } 
        finally { 
            setSaving(false); 
        }
    };

    const edit = (item) => { 
        setForm({ ...item, last_vaccination: item.last_vaccination || '' }); 
        setEditing(item.id); 
        setOpen(true); 
    };

    const remove = async (id) => {
        if (!window.confirm(`Delete this ${label.toLowerCase()} record?`))
            return;
        try {
            await api(`${endpoint}${id}/`, { method: 'DELETE' });
            notify(`${label} deleted successfully.`); 
            load();
        }
        catch (error) { 
            notify(error.message, 'error'); 
        }
    };

    const fields = livestock ? 
        [
            ['animal_type', 'Animal type', 'text'],
            ['breed', 'Breed', 'text'], 
            ['quantity', 'Quantity', 'number'],
            ['date_acquired', 'Date acquired', 'date'],
            ['health_status', 'Health status', 'text'],
            ['last_vaccination', 'Last vaccination', 'date']
        ] :
        [
            ['name', 'Crop name', 'text'], 
            ['variety', 'Variety', 'text'],
            ['area_acres', 'Area (acres)', 'number'],
            ['planting_date', 'Planting date', 'date']
        ];

    if (livestock)
        return (
            <LivestockRecords 
                items={items}
                form={form} 
                editing={editing} 
                open={open}
                loading={loading} 
                saving={saving} 
                setOpen={setOpen}
                setEditing={setEditing} 
                setForm={setForm} 
                change={change}
                submit={submit} 
                edit={edit} 
                remove={remove} 
            />
        );

    return (
        <section className="farm-records">
            <header>
                <h3>My {livestock ? 'Livestock' : 'Crops'}</h3>
                <button onClick={() => { 
                    setOpen(true); 
                    setEditing(null); 
                    setForm(blank) 
                }}>
                    Add New {label}
                </button>
            </header>
            {open && (
                <form onSubmit={submit}>
                    <h4>{editing ? `Edit ${label}` : `Add New ${label}`}</h4>
                    <div className="record-fields">
                        {fields.map(([name, placeholder, type]) =>
                            <input 
                                key={name} 
                                name={name} 
                                type={type} 
                                min={type === 'number' ? '0.01' : undefined} 
                                step={name === 'area_acres' ? '0.01' : undefined}
                                required={['name', 'area_acres', 'planting_date', 'animal_type', 'quantity', 'date_acquired'].includes(name)}
                                placeholder={placeholder} 
                                value={form[name] || ''} 
                                onChange={change} 
                            />
                        )}
                    </div>
                    <div className="record-actions">
                        <button disabled={saving}>
                            {saving ? 'Saving…' : `Save ${label}`}
                        </button>
                        <button type="button" onClick={() => setOpen(false)}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}
            {loading ? 
                <p>Loading {label.toLowerCase()} records…</p> : 
                items.length === 0 ? 
                    <p className="empty">No {label.toLowerCase()} records saved yet.</p> :
                    <div className="record-grid">
                        {items.map((item) => (
                            <article key={item.id}>
                                <h4>{livestock ? item.animal_type : item.name}</h4>
                                {livestock ? (
                                    <>
                                        <p>Breed: {item.breed || 'Not specified'}</p>
                                        <p>Quantity: {item.quantity}</p>
                                        <p>Health: {item.health_status}</p>
                                        <p>Acquired: {item.date_acquired}</p>
                                    </>
                                ) : (
                                    <>
                                        <p>Variety: {item.variety || 'Not specified'}</p>
                                        <p>Area: {item.area_acres} acres</p>
                                        <p>Planted: {item.planting_date}</p>
                                    </>
                                )}
                                <div className="record-actions">
                                    <button onClick={() => edit(item)}>Edit</button>
                                    <button onClick={() => remove(item.id)}>Delete</button>
                                </div>
                            </article>
                        ))}
                    </div>
            }
            <style>{css}</style>
        </section>
    );
}

const css = `
.farm-records header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 20px;
}
.farm-records h3,
.farm-records h4 {
    color: #1a2e17;
}
.farm-records button {
    background: #2b6e3c;
    color: #fff;
    border: 0;
    border-radius: 24px;
    padding: 9px 16px;
    cursor: pointer;
    font-weight: 600;
}
.farm-records form,
.farm-records article {
    background: #fafef7;
    border: 1px solid #e2efd8;
    border-radius: 18px;
    padding: 18px;
    margin-bottom: 18px;
}
.record-fields,
.record-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
}
.record-fields input {
    padding: 10px;
    border: 1px solid #d4e4ca;
    border-radius: 9px;
}
.record-grid article {
    margin: 0;
}
.record-grid p {
    color: #5e7254;
    margin: 5px 0;
    font-size: 0.86rem;
}
.record-actions {
    display: flex;
    gap: 8px;
    margin-top: 14px;
}
.record-actions button + button {
    background: #fff;
    color: #2b6e3c;
    border: 1px solid #d4e4ca;
}
.empty {
    color: #5e7254;
}
@media(max-width:700px) {
    .record-fields,
    .record-grid {
        grid-template-columns: 1fr;
    }
}`;

function LivestockRecords({ 
    items, 
    form, 
    editing, 
    open, 
    loading, 
    saving, 
    setOpen, 
    setEditing, 
    setForm, 
    change, 
    submit, 
    edit, 
    remove 
}) {
    const reset = () => { 
        setForm(livestockBlank); 
        setEditing(null); 
        setOpen(true); 
    };

    return (
        <section className="farm-records">
            <header>
                <h3>My Livestock</h3>
                <button onClick={reset}>Add New Livestock</button>
            </header>
            {open && (
                <form onSubmit={submit}>
                    <h4>{editing ? 'Edit Livestock' : 'Add New Livestock'}</h4>
                    <div className="record-fields">
                        <select name="animal_type" value={form.animal_type} onChange={change} required>
                            <option value="">Select type</option>
                            <option value="Dairy Cow">Dairy Cow</option>
                            <option value="Beef Cattle">Beef Cattle</option>
                            <option value="Goats">Goats</option>
                            <option value="Sheep">Sheep</option>
                            <option value="Chicken">Chicken</option>
                        </select>
                        <input 
                            name="breed" 
                            type="text" 
                            placeholder="Breed" 
                            value={form.breed} 
                            onChange={change} 
                        />
                        <input 
                            name="quantity" 
                            type="number" 
                            min="0.01" 
                            step="0.01" 
                            placeholder="Quantity" 
                            value={form.quantity} 
                            onChange={change} 
                            required 
                        />
                        <input 
                            name="date_acquired" 
                            type="date" 
                            value={form.date_acquired} 
                            onChange={change} 
                            required 
                        />
                    </div>
                    <div className="record-actions">
                        <button disabled={saving}>
                            {saving ? 'Saving...' : 'Save Livestock'}
                        </button>
                        <button type="button" onClick={() => setOpen(false)}>
                            Cancel
                        </button>
                    </div>
                </form>
            )}
            {loading ? 
                <p>Loading livestock records...</p> : 
                items.length === 0 ? 
                    <p className="empty">No livestock records saved yet.</p> :
                    <div className="record-grid">
                        {items.map((item) => (
                            <article key={item.id}>
                                <h4>{item.animal_type}</h4>
                                <p>Breed: {item.breed || 'Not specified'}</p>
                                <p>Quantity: {item.quantity}</p>
                                <p>Date: {item.date_acquired}</p>
                                <div className="record-actions">
                                    <button onClick={() => edit(item)}>Edit</button>
                                    <button onClick={() => remove(item.id)}>Delete</button>
                                </div>
                            </article>
                        ))}
                    </div>
            }
            <style>{css}</style>
        </section>
    );
}
