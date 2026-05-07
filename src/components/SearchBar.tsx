'use client'

import { useState, useMemo } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Search, Filter, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  placeholder?: string
  onSearch: (query: string) => void
  className?: string
}

export function SearchBar({ placeholder = 'Cari...', onSearch, className }: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSearch = (value: string) => {
    setQuery(value)
    onSearch(value)
  }

  const clearSearch = () => {
    setQuery('')
    onSearch('')
  }

  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      <Input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        className="pl-10 pr-10"
      />
      {query && (
        <button
          onClick={clearSearch}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}

interface FilterOption {
  value: string
  label: string
}

interface FilterDropdownProps {
  options: FilterOption[]
  selectedValue: string
  onSelect: (value: string) => void
  label: string
}

export function FilterDropdown({ options, selectedValue, onSelect, label }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectedLabel = options.find(o => o.value === selectedValue)?.label || label

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2"
      >
        <Filter className="w-4 h-4" />
        <span>{selectedLabel}</span>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onSelect(option.value)
                  setIsOpen(false)
                }}
                className={cn(
                  "w-full text-left px-4 py-2 hover:bg-gray-50 transition",
                  selectedValue === option.value && "bg-blue-50 text-blue-600"
                )}
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Hook for filtering data
export function useFilter<T>(
  items: T[],
  searchFn: (item: T, query: string) => boolean,
  filterFn?: (item: T, filter: string) => boolean
) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterValue, setFilterValue] = useState('')

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = searchFn(item, searchQuery)
      const matchesFilter = filterFn ? filterFn(item, filterValue) : true
      return matchesSearch && matchesFilter
    })
  }, [items, searchQuery, filterValue, searchFn, filterFn])

  return {
    filteredItems,
    searchQuery,
    setSearchQuery,
    filterValue,
    setFilterValue,
  }
}
