import test from 'node:test'
import assert from 'node:assert/strict'
import {bestByDay} from '../src/series.ts'

const set = (reps, kg = 80, done = true, day = '2026-12-01') => ({day, kg, reps, done})
const first = {day:'2026-12-01',reps:8}

test('Сравниваются подходы с одинаковым весом', () =>
  assert.deepEqual(bestByDay([set(8),set(10,75)],80,8),[first]))
test('Пропущенные подходы не участвуют', () =>
  assert.deepEqual(bestByDay([set(8),set(12,80,false)],80,8),[first]))
test('Выбирается максимум за день', () =>
  assert.deepEqual(bestByDay([set(7),set(8),set(6)],80,8),[first]))
test('Для собственного веса допустимы 0 кг', () =>
  assert.deepEqual(bestByDay([set(8,0)],0,8),[first]))
test('Нет данных для выбранного веса', () =>
  assert.deepEqual(bestByDay([set(8)],90,8),[]))
test('Ограничение применяется после сортировки и группировки', () =>
  assert.deepEqual(bestByDay([set(5,80,true,'2026-12-03'),set(8),set(7)],80,1),
    [{day:'2026-12-03',reps:5}]))
test('Пустой период и ошибочные значения', () => {
  assert.deepEqual(bestByDay([set(8)],80,0),[])
  assert.deepEqual(bestByDay([set(NaN),set(0),set(-3)],80,4),[])
})
