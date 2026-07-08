'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Package,
  Tag,
  ChevronDown,
  ChevronUp,
  ImagePlus,
  X,
  ChevronLeft,
  ChevronRight,
  Upload,
  ImageIcon,
} from 'lucide-react';
import { products, productCategories, type Product } from './data';

const tierColors: Record<string, string> = {
  Premium: 'bg-[#FFF6DC] text-[#C49A2A]',
  'Mid-Range': 'bg-[#E1EFF6] text-[#6BA5C4]',
  Value: 'bg-[#E6F2E8] text-[#5E9A64]',
};

const statusBadgeClass: Record<string, string> = {
  Active: 'badge-approved',
  Draft: 'badge-draft',
  Discontinued: 'badge-archived',
};

export default function ProductCatalog() {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [data, setData] = useState<Product[]>(products);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: '', category: '', priceRange: '', firmness: '', tier: 'Mid-Range' as Product['tier'],
    status: 'Draft' as Product['status'], description: '', sellingPitch: '',
    features: '', benefits: '', tags: '',
  });
  const [formImages, setFormImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Image viewer state for each card
  const [activeImageIndex, setActiveImageIndex] = useState<Record<number, number>>({});

  const filtered = data.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const openDialog = (p: Product | null) => {
    setEditing(p);
    if (p) {
      setForm({
        name: p.name, category: p.category, priceRange: p.priceRange,
        firmness: p.firmness, tier: p.tier, status: p.status,
        description: p.description, sellingPitch: p.sellingPitch,
        features: p.features.join(', '), benefits: p.benefits.join(', '),
        tags: p.tags.join(', '),
      });
      setFormImages([...p.images]);
    } else {
      setForm({ name: '', category: '', priceRange: '', firmness: '', tier: 'Mid-Range', status: 'Draft', description: '', sellingPitch: '', features: '', benefits: '', tags: '' });
      setFormImages([]);
    }
    setDialogOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setFormImages((prev) => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFormImage = (index: number) => {
    setFormImages((prev) => prev.filter((_, i) => i !== index));
  };

  const save = () => {
    const parsedProduct = {
      ...form,
      features: form.features.split(',').map((s) => s.trim()).filter(Boolean),
      benefits: form.benefits.split(',').map((s) => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
      images: formImages,
    };
    if (editing) {
      setData(data.map((p) => p.id === editing.id ? { ...p, ...parsedProduct } : p));
      toast({ title: 'Product updated', description: `${form.name} has been updated.` });
    } else {
      const newP: Product = { id: Date.now(), ...parsedProduct };
      setData([...data, newP]);
      toast({ title: 'Product added', description: `${form.name} has been created.` });
    }
    setDialogOpen(false);
  };

  const deleteProduct = (id: number) => {
    setData(data.filter((p) => p.id !== id));
    toast({ title: 'Product deleted' });
  };

  const getActiveImage = (productId: number, images: string[]) => {
    if (images.length === 0) return null;
    const idx = activeImageIndex[productId] ?? 0;
    return images[idx] || images[0];
  };

  const navigateImage = (productId: number, direction: 'prev' | 'next', totalImages: number) => {
    const currentIdx = activeImageIndex[productId] ?? 0;
    let newIdx: number;
    if (direction === 'prev') {
      newIdx = currentIdx <= 0 ? totalImages - 1 : currentIdx - 1;
    } else {
      newIdx = currentIdx >= totalImages - 1 ? 0 : currentIdx + 1;
    }
    setActiveImageIndex((prev) => ({ ...prev, [productId]: newIdx }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1A2744]">Product Catalog</h2>
        <p className="text-sm text-[#7A8599] mt-1">Manage Sleepwell product catalog and details.</p>
      </div>

      {/* Filters */}
      <Card className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#5E9A64] text-white'
                      : 'bg-[#F5EFE3] text-[#7A8599] hover:bg-[#E8E0D4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A8599]" />
                <Input
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-9 w-56 bg-white border-[#E8E0D4] rounded-[10px] text-sm"
                />
              </div>
              <Button onClick={() => openDialog(null)} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px] h-9">
                <Plus className="w-4 h-4 mr-1" /> Add Product
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((product) => {
          const isExpanded = expandedId === product.id;
          const currentImage = getActiveImage(product.id, product.images);
          const currentImageIdx = activeImageIndex[product.id] ?? 0;
          return (
            <Card key={product.id} className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              {/* Product Image Gallery */}
              <div className="relative w-full h-44 bg-[#F5EFE3] overflow-hidden group">
                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <Package className="w-10 h-10 text-[#E8E0D4] mx-auto" />
                      <p className="text-[10px] text-[#7A8599] mt-1">No image</p>
                    </div>
                  </div>
                )}

                {/* Image navigation arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigateImage(product.id, 'prev', product.images.length); }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigateImage(product.id, 'next', product.images.length); }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Image dots indicator */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
                    {product.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => { e.stopPropagation(); setActiveImageIndex((prev) => ({ ...prev, [product.id]: idx })); }}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          idx === currentImageIdx ? 'bg-white w-3' : 'bg-white/50 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Image count badge */}
                {product.images.length > 0 && (
                  <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ImageIcon className="w-3 h-3" /> {product.images.length}
                  </div>
                )}

                {/* Edit & Delete overlay */}
                <div className="absolute top-2 left-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" className="h-7 w-7 bg-white/90 hover:bg-white shadow-sm rounded-full" onClick={() => openDialog(product)}>
                    <Edit2 className="w-3.5 h-3.5 text-[#6BA5C4]" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 bg-white/90 hover:bg-white shadow-sm rounded-full" onClick={() => deleteProduct(product.id)}>
                    <Trash2 className="w-3.5 h-3.5 text-[#D45B5B]" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-[#1A2744] text-sm">{product.name}</h3>
                    <p className="text-[10px] text-[#7A8599]">{product.category}</p>
                  </div>
                </div>

                <p className="text-xs text-[#7A8599] mb-3 line-clamp-2">{product.description}</p>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${tierColors[product.tier]}`}>
                    {product.tier}
                  </span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeClass[product.status]}`}>
                    {product.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div className="bg-[#F5EFE3] rounded-[8px] px-2 py-1.5">
                    <span className="text-[#7A8599]">Price</span>
                    <p className="font-medium text-[#1A2744]">{product.priceRange}</p>
                  </div>
                  <div className="bg-[#F5EFE3] rounded-[8px] px-2 py-1.5">
                    <span className="text-[#7A8599]">Firmness</span>
                    <p className="font-medium text-[#1A2744]">{product.firmness}</p>
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-3 pt-3 border-t border-[#E8E0D4]">
                    <div>
                      <p className="text-[10px] font-semibold text-[#C49A2A] uppercase mb-1">Selling Pitch</p>
                      <p className="text-xs text-[#1A2744]">{product.sellingPitch}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-[#5E9A64] uppercase mb-1">Features</p>
                      <ul className="space-y-0.5">
                        {product.features.map((f, i) => (
                          <li key={i} className="text-xs text-[#7A8599] flex items-start gap-1">
                            <span className="w-1 h-1 rounded-full bg-[#5E9A64] mt-1.5 shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-[#6BA5C4] uppercase mb-1">Benefits</p>
                      <ul className="space-y-0.5">
                        {product.benefits.map((b, i) => (
                          <li key={i} className="text-xs text-[#7A8599] flex items-start gap-1">
                            <span className="w-1 h-1 rounded-full bg-[#6BA5C4] mt-1.5 shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* All images thumbnail strip in expanded view */}
                    {product.images.length > 1 && (
                      <div>
                        <p className="text-[10px] font-semibold text-[#8B5FBF] uppercase mb-1">All Images ({product.images.length})</p>
                        <div className="flex gap-2 overflow-x-auto pb-1">
                          {product.images.map((img, idx) => (
                            <div
                              key={idx}
                              onClick={() => setActiveImageIndex((prev) => ({ ...prev, [product.id]: idx }))}
                              className={`w-14 h-10 rounded-[6px] overflow-hidden shrink-0 cursor-pointer border-2 transition-colors ${
                                idx === currentImageIdx ? 'border-[#5E9A64]' : 'border-transparent hover:border-[#E8E0D4]'
                              }`}
                            >
                              <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1">
                      {product.tags.map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-[10px] bg-[#F5EFE3] text-[#7A8599] rounded-full px-2 py-0">
                          <Tag className="w-2.5 h-2.5 mr-1" />{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full mt-2 text-[#7A8599] hover:text-[#1A2744] text-xs"
                  onClick={() => setExpandedId(isExpanded ? null : product.id)}
                >
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5 mr-1" /> : <ChevronDown className="w-3.5 h-3.5 mr-1" />}
                  {isExpanded ? 'Show Less' : 'Show Details'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-[#7A8599]">No products found.</div>
        )}
      </div>

      {/* Add/Edit Product Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#FFF8ED] border-[#E8E0D4] rounded-2xl max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1A2744]">{editing ? 'Edit Product' : 'Add Product'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            {/* Image Upload Section */}
            <div className="space-y-2">
              <Label className="text-[#1A2744] text-sm font-medium flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#8B5FBF]" /> Product Images
              </Label>

              {/* Image Previews */}
              {formImages.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {formImages.map((img, idx) => (
                    <div key={idx} className="relative group rounded-[10px] overflow-hidden border border-[#E8E0D4] aspect-square">
                      <img src={img} alt={`Product image ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        onClick={() => removeFormImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#D45B5B] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      <div className="absolute bottom-1 left-1 bg-black/50 text-white text-[9px] px-1.5 py-0.5 rounded-full">
                        {idx + 1}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#E8E0D4] rounded-[10px] p-4 flex flex-col items-center justify-center cursor-pointer hover:border-[#5E9A64] hover:bg-[#E6F2E8]/30 transition-colors"
              >
                <Upload className="w-6 h-6 text-[#7A8599] mb-1.5" />
                <p className="text-xs font-medium text-[#1A2744]">Click to upload images</p>
                <p className="text-[10px] text-[#7A8599] mt-0.5">PNG, JPG, WEBP up to 5MB each</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />

              {formImages.length > 0 && (
                <p className="text-[10px] text-[#7A8599] text-center">{formImages.length} image{formImages.length !== 1 ? 's' : ''} uploaded &bull; Hover to remove</p>
              )}
            </div>

            <div className="border-t border-[#E8E0D4]" />

            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Product Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {productCategories.filter((c) => c !== 'All').map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Tier</Label>
                <Select value={form.tier} onValueChange={(v: Product['tier']) => setForm({ ...form, tier: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="Mid-Range">Mid-Range</SelectItem>
                    <SelectItem value="Value">Value</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Price Range</Label>
                <Input value={form.priceRange} onChange={(e) => setForm({ ...form, priceRange: e.target.value })} placeholder="₹X - ₹Y" className="bg-white border-[#E8E0D4] rounded-[10px]" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[#1A2744] text-sm font-medium">Firmness</Label>
                <Select value={form.firmness} onValueChange={(v) => setForm({ ...form, firmness: v })}>
                  <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Soft">Soft</SelectItem>
                    <SelectItem value="Medium-Soft">Medium-Soft</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Medium-Firm">Medium-Firm</SelectItem>
                    <SelectItem value="Firm">Firm</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[60px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Selling Pitch</Label>
              <Textarea value={form.sellingPitch} onChange={(e) => setForm({ ...form, sellingPitch: e.target.value })} className="bg-white border-[#E8E0D4] rounded-[10px] min-h-[60px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Features (comma-separated)</Label>
              <Input value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="Feature 1, Feature 2, ..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Benefits (comma-separated)</Label>
              <Input value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} placeholder="Benefit 1, Benefit 2, ..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Tags (comma-separated)</Label>
              <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="tag1, tag2, ..." className="bg-white border-[#E8E0D4] rounded-[10px]" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[#1A2744] text-sm font-medium">Status</Label>
              <Select value={form.status} onValueChange={(v: Product['status']) => setForm({ ...form, status: v })}>
                <SelectTrigger className="bg-white border-[#E8E0D4] rounded-[10px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Discontinued">Discontinued</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-[#E8E0D4] rounded-[10px]">Cancel</Button>
            <Button onClick={save} className="bg-[#5E9A64] hover:bg-[#3D6B42] text-white rounded-[10px]">Save Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
