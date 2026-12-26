import test from 'node:test';
import assert from 'node:assert/strict';
import {migrateKnownTariff2027,activeTariff,calculate,annualTariffComparison,validState} from '../calculations.mjs';
const fixture=()=>({schemaVersion:1,settings:{baselineKwh:1000,periodStart:'2026-12-29',periodEnd:'2027-01-04',invoiceDate:'2027-01-10',lastYearKwh:5000},tariffs:[{id:'old',from:'2026-05-20',priceCt:30.3569,baseYear:180}],readings:[{id:'r',date:'2027-01-02',kwh:1040}],payments:[{id:'p',date:'2026-12-30',amount:150,paid:true}]});
test('Add confirmed price once; data and original state unchanged',()=>{
 const s=fixture(),before=structuredClone(s),{state,added}=migrateKnownTariff2027(s);
 assert.equal(added,true); assert.deepEqual(s,before); assert.equal(validState(state),true);
 assert.deepEqual(state.readings,s.readings);assert.deepEqual(state.payments,s.payments);assert.deepEqual(state.settings,s.settings);
 assert.equal(activeTariff(state.tariffs,'2026-12-31').priceCt,30.3569);assert.equal(activeTariff(state.tariffs,'2027-01-01').priceCt,34.97);
 assert.equal(migrateKnownTariff2027(state).added,false);assert.strictEqual(migrateKnownTariff2027(state).state,state);
});
test('Cross-year measured cost and projection use the applicable rate',()=>{
 const s=migrateKnownTariff2027(fixture()).state,c=calculate(s,'2027-01-02');
 assert.ok(Math.abs(c.measuredEnergyCost-(20*.303569+20*.3497))<1e-8);
 assert.ok(Math.abs(c.measuredBaseCost-4*180/365)<1e-8);
 assert.ok(Math.abs(c.forecastCost-(20*.303569+40*.3497+6*180/365))<1e-8);
 assert.equal(c.paid,150);assert.equal(c.forecastKwh,60);
});
test('December costs unchanged, January forecast changes',()=>{
 const s=fixture();s.readings=[{id:'r',date:'2026-12-31',kwh:1020}];
 const old=calculate(s,'2026-12-31'),after=calculate(migrateKnownTariff2027(s).state,'2026-12-31');
 assert.equal(old.measuredCost,after.measuredCost);assert.ok(after.forecastCost>old.forecastCost);
});
test('Manual January entry and unknown tariffs are never overwritten',()=>{
 for(const t of [{id:'custom',from:'2027-01-01',priceCt:32.65,baseYear:180},{id:'other',from:'2026-12-01',priceCt:29,baseYear:180}]){
 const s=fixture();s.tariffs.push(t);assert.strictEqual(migrateKnownTariff2027(s).state,s);}
 const s=fixture();s.tariffs[0].baseYear=200;assert.strictEqual(migrateKnownTariff2027(s).state,s);
 const fresh=fixture();fresh.tariffs[0].from='2027-02-01';assert.equal(migrateKnownTariff2027(fresh).added,false);
});
test('Rounded previous rate accepted; later tariff retained',()=>{
 const s=fixture();s.tariffs[0].priceCt=30.36;s.tariffs.push({id:'later',from:'2027-02-01',priceCt:32,baseYear:180});
 const result=migrateKnownTariff2027(s);assert.equal(result.added,true);assert.equal(activeTariff(result.state.tariffs,'2027-02-01').priceCt,32);
});
test('Tariff comparison uses price sheet numbers, full base',()=>{
 const c=annualTariffComparison(5000);assert.ok(Math.abs(c.old-1698)<1e-9);assert.ok(Math.abs(c.newCost-1928.5)<1e-9);assert.ok(Math.abs(c.difference-230.5)<1e-9);assert.equal(annualTariffComparison(NaN),null);
});
