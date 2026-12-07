import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'

function RemoveFavoriteDialog({ open, title, onClose, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="remove-favorite-title"
    >
      <DialogTitle id="remove-favorite-title">
        Убрать из избранного?
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          Мероприятие «{title}» больше не будет отображаться в избранном.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>Отмена</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Да, убрать
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default RemoveFavoriteDialog
