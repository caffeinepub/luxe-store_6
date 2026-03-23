import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  type Product,
  ProductCategory,
  useCreateProduct,
  useDeleteProduct,
  useGetAllProducts,
  useUpdateProduct,
} from "../hooks/useQueries";

interface AdminPanelProps {
  onClose: () => void;
}

type FormState = {
  name: string;
  category: ProductCategory;
  price: string;
  description: string;
  imageFile: File | null;
};

const EMPTY_FORM: FormState = {
  name: "",
  category: ProductCategory.Clothing,
  price: "",
  description: "",
  imageFile: null,
};

export default function AdminPanel({ onClose }: AdminPanelProps) {
  const { data: products, isLoading } = useGetAllProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const { identity } = useInternetIdentity();

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openCreateForm = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      description: product.description,
      imageFile: null,
    });
    setFormOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) {
      toast.error("You must be logged in to manage products");
      return;
    }

    const price = Number.parseFloat(form.price);
    if (Number.isNaN(price) || price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      let imageId: ExternalBlob | undefined = undefined;

      if (form.imageFile) {
        const bytes = new Uint8Array(await form.imageFile.arrayBuffer());
        imageId = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
          setUploadProgress(pct),
        );
      } else if (editingProduct?.imageId instanceof ExternalBlob) {
        imageId = editingProduct.imageId;
      }

      const productData: Product = {
        id: editingProduct?.id ?? crypto.randomUUID(),
        name: form.name,
        category: form.category,
        price,
        description: form.description,
        imageId,
      };

      if (editingProduct) {
        await updateProduct.mutateAsync(productData);
        toast.success("Product updated successfully");
      } else {
        await createProduct.mutateAsync(productData);
        toast.success("Product created successfully");
      }

      setFormOpen(false);
      setForm(EMPTY_FORM);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct.mutateAsync(deleteTarget.id);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 bg-black/50"
        onClick={onClose}
        data-ocid="admin.modal"
      />

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full max-w-4xl z-50 bg-background shadow-2xl flex flex-col"
        data-ocid="admin.panel"
      >
        <div className="flex items-center justify-between px-8 py-6 border-b bg-primary text-primary-foreground">
          <div>
            <h2 className="font-display text-xl font-bold tracking-wide">
              Admin Dashboard
            </h2>
            <p className="text-primary-foreground/60 text-xs font-sans tracking-wider uppercase mt-0.5">
              Product Management
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              onClick={openCreateForm}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-xs tracking-wider uppercase"
              data-ocid="admin.add_product_button"
            >
              <Plus className="h-3.5 w-3.5 mr-1" />
              Add Product
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="text-primary-foreground/60 hover:text-primary-foreground"
              data-ocid="admin.close_button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {isLoading ? (
            <div
              className="flex justify-center py-20"
              data-ocid="admin.loading_state"
            >
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : !products || products.length === 0 ? (
            <div className="text-center py-20" data-ocid="admin.empty_state">
              <p className="text-muted-foreground font-sans text-sm tracking-wider uppercase mb-4">
                No products yet
              </p>
              <Button
                onClick={openCreateForm}
                data-ocid="admin.add_first_product_button"
              >
                <Plus className="h-4 w-4 mr-2" /> Add Your First Product
              </Button>
            </div>
          ) : (
            <Table data-ocid="admin.products.table">
              <TableHeader>
                <TableRow>
                  <TableHead className="font-sans text-xs tracking-widest uppercase">
                    Product
                  </TableHead>
                  <TableHead className="font-sans text-xs tracking-widest uppercase">
                    Category
                  </TableHead>
                  <TableHead className="font-sans text-xs tracking-widest uppercase">
                    Price
                  </TableHead>
                  <TableHead className="font-sans text-xs tracking-widest uppercase">
                    Description
                  </TableHead>
                  <TableHead className="font-sans text-xs tracking-widest uppercase text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product, i) => (
                  <TableRow
                    key={product.id}
                    data-ocid={`admin.products.row.${i + 1}`}
                  >
                    <TableCell className="font-display font-semibold">
                      {product.name}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          product.category === "Clothing"
                            ? "default"
                            : "secondary"
                        }
                        className="text-[10px] tracking-wider uppercase"
                      >
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-sans font-medium">
                      ${product.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm max-w-xs truncate font-sans">
                      {product.description}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openEditForm(product)}
                          data-ocid={`admin.products.edit_button.${i + 1}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setDeleteTarget(product)}
                          data-ocid={`admin.products.delete_button.${i + 1}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </motion.div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent
          className="max-w-lg"
          data-ocid="admin.product_form.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="prod-name"
                className="text-xs tracking-wider uppercase font-sans"
              >
                Product Name
              </Label>
              <Input
                id="prod-name"
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                required
                placeholder="e.g. Ivory Silk Blouse"
                data-ocid="admin.product_form.name.input"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs tracking-wider uppercase font-sans">
                  Category
                </Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((p) => ({ ...p, category: v as ProductCategory }))
                  }
                >
                  <SelectTrigger data-ocid="admin.product_form.category.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ProductCategory.Clothing}>
                      Clothing
                    </SelectItem>
                    <SelectItem value={ProductCategory.Perfume}>
                      Perfume
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="prod-price"
                  className="text-xs tracking-wider uppercase font-sans"
                >
                  Price ($)
                </Label>
                <Input
                  id="prod-price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, price: e.target.value }))
                  }
                  required
                  placeholder="0.00"
                  data-ocid="admin.product_form.price.input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="prod-desc"
                className="text-xs tracking-wider uppercase font-sans"
              >
                Description
              </Label>
              <Textarea
                id="prod-desc"
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                rows={3}
                placeholder="Describe the product..."
                data-ocid="admin.product_form.description.textarea"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs tracking-wider uppercase font-sans">
                Product Image
              </Label>
              <label
                htmlFor="prod-image"
                className="flex items-center justify-center gap-3 border-2 border-dashed border-border rounded-sm p-6 cursor-pointer hover:border-primary/50 transition-colors"
                data-ocid="admin.product_form.image.dropzone"
              >
                <input
                  id="prod-image"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setForm((p) => ({ ...p, imageFile: file }));
                  }}
                  data-ocid="admin.product_form.image.upload_button"
                />
                <Upload className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-sans text-muted-foreground">
                  {form.imageFile
                    ? form.imageFile.name
                    : "Click to upload image"}
                </span>
              </label>
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setFormOpen(false)}
                data-ocid="admin.product_form.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                data-ocid="admin.product_form.submit_button"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
                  </>
                ) : editingProduct ? (
                  "Update Product"
                ) : (
                  "Create Product"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="admin.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Delete Product
            </AlertDialogTitle>
            <AlertDialogDescription className="font-sans">
              Are you sure you want to delete &ldquo;{deleteTarget?.name}
              &rdquo;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="admin.delete.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
