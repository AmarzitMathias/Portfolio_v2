import { expect, test } from 'vitest'
import { skills as Skills, projects as Projects } from '../data/index'
import { SKILL_CATEGORIES } from '../types/portfolio'

test('Unique Project id test', () => {
    // Check that all projects have unique ids
    const projectIds = Projects.map((project) => project.id)
    expect(Projects.length).toBeGreaterThan(0)
    for (const id of projectIds) {
        expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/) // Ensure each id follows the kebab-case format and requires at least one character (lowercase letters, numbers, and hyphens)
    }
    const duplicateIds = projectIds.filter((id, index) => projectIds.indexOf(id) !== index)
    expect(duplicateIds).toEqual([])
})

test('Project skills name test', () => {
    // Check that all skills used in projects are present in the skills list
    const skillNameList = Skills.map((skill) => skill.name)
    const projectSkillsName = Projects.flatMap((project) => project.skills)
    expect(Skills.length).toBeGreaterThan(0)
    expect(Skills.every((skill) => skill.name.trim() !== '')).toBe(true)

    for (const skill of projectSkillsName) {
        expect(skillNameList).toContain(skill)
    }
})

test('Unique Skill name test', () => {
    // Check that all skills have unique names
    const skillNames = Skills.map((skill) => skill.name)
    expect(Skills.length).toBeGreaterThan(0)
    const duplicateNames = skillNames.filter((name, index) => skillNames.indexOf(name) !== index)
    expect(duplicateNames).toEqual([])
    expect(Skills.every((skill) => skill.name.trim() !== '')).toBe(true)
})

test('Skill category test', () => {
    // Check that all skills have valid categories

    const skillCategories = SKILL_CATEGORIES
    expect(Skills.length).toBeGreaterThan(0)
    for (const skill of Skills) {
        expect(skillCategories).toContain(skill.category)
    }
})
